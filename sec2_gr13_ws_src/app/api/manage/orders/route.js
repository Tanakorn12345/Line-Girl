import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import pool from '../../../../lib/db';


async function verifyShopOwner(request) {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token');
    if (!token) return { isShopOwner: false, error: 'Authentication required.', status: 401 };
    try {
        if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured.');
        const decoded = jwt.verify(token.value, process.env.JWT_SECRET);
        if (decoded.role !== 'shop') { 
            return { isShopOwner: false, error: 'Forbidden: Shop owner access required.', status: 403 };
        }
        return { isShopOwner: true, shopUser: decoded };
    } catch (error) {
        return { isShopOwner: false, error: 'Invalid or expired token.', status: 401 };
    }
}

// ---  หา Restaurant ID) ---
async function getRestaurantId(connection, ownerUserId) {
     const [restaurantRows] = await connection.execute(
        'SELECT Restaurant_Id FROM Restaurant WHERE owner_user_id = ?',
        [ownerUserId]
     );
     if (restaurantRows.length === 0) return null; 
     return restaurantRows[0].Restaurant_Id;
}

// --- API Handler สำหรับ GET (ดึงออเดอร์ทั้งหมดของร้าน) ---
export async function GET(request) {
    const authCheck = await verifyShopOwner(request);
    if (!authCheck.isShopOwner) {
        return NextResponse.json({ message: authCheck.error }, { status: authCheck.status });
    }
    const ownerUserId = authCheck.shopUser.id;
    
    let connection;
    try {
        connection = await pool.getConnection();
        const restaurantId = await getRestaurantId(connection, ownerUserId);
        
        if (!restaurantId) {
            connection.release();
            return NextResponse.json({ message: 'Restaurant not found for this user.' }, { status: 404 });
        }

        // --- คิวรีออเดอร์ โดย JOIN กับตาราง users เพื่อเอาชื่อลูกค้า ---
        const [orderRows] = await connection.execute(
            `SELECT 
                O.OrderCart_Id, 
                O.total_amount, 
                O.status, 
                O.created_at, 
                U.username as customerName
             FROM OrderCart O
             JOIN users U ON O.User_Id = U.id
             WHERE O.Restaurant_Id = ?
             ORDER BY O.created_at DESC`, // เรียงจากออเดอร์ล่าสุด
            [restaurantId]
        );

        connection.release();
        return NextResponse.json({ orders: orderRows }, { status: 200 });

    } catch (error) {
        console.error('GET /api/manage/orders error:', error);
        if (connection) connection.release();
        return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
    }
}