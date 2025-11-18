import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import pool from '../../../../../lib/db';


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


async function getRestaurantId(connection, ownerUserId) {
     const [restaurantRows] = await connection.execute(
        'SELECT Restaurant_Id FROM Restaurant WHERE owner_user_id = ?',
        [ownerUserId]
     );
     if (restaurantRows.length === 0) return null; 
     return restaurantRows[0].Restaurant_Id;
}

// --- API Handler สำหรับ PUT (อัปเดตสถานะออเดอร์) ---
export async function PUT(request, { params }) {
    const { orderId } = await params;
    
    const authCheck = await verifyShopOwner(request);
    if (!authCheck.isShopOwner) {
        return NextResponse.json({ message: authCheck.error }, { status: authCheck.status });
    }
    const ownerUserId = authCheck.shopUser.id;
    
    let connection;
    try {
        const { status } = await request.json(); // รับสถานะใหม่จาก body
        if (!status) {
            return NextResponse.json({ message: 'New status is required.' }, { status: 400 });
        }
        
        // (เช็คว่า status ที่ส่งมาถูกต้อง เช่น 'Cooking', 'Completed', 'Cancelled')
        const allowedStatus = ['Pending', 'Cooking', 'Ready', 'Completed', 'Cancelled'];
        if (!allowedStatus.includes(status)) {
            return NextResponse.json({ message: 'Invalid status value.' }, { status: 400 });
        }

        connection = await pool.getConnection();
        const restaurantId = await getRestaurantId(connection, ownerUserId);
        
        if (!restaurantId) {
            connection.release();
            return NextResponse.json({ message: 'Restaurant not found.' }, { status: 404 });
        }

        // --- อัปเดตสถานะ โดยเช็คให้แน่ใจว่าออเดอร์นี้เป็นของร้านนี้จริงๆ ---
        const [updateResult] = await connection.execute(
            'UPDATE OrderCart SET status = ? WHERE OrderCart_Id = ? AND Restaurant_Id = ?',
            [status, orderId, restaurantId]
        );

        connection.release();

        if (updateResult.affectedRows === 0) {
            // ถ้าไม่เจอออเดอร์ (อาจจะ ID ผิด หรือ ออเดอร์นี้ไม่ได้เป็นของร้านนี้)
            return NextResponse.json({ message: 'Order not found or access denied.' }, { status: 404 });
        }

        return NextResponse.json({ message: `Order ${orderId} status updated to ${status}.` }, { status: 200 });

    } catch (error) {
        console.error(`PUT /api/manage/orders/${orderId} error:`, error);
        if (connection) connection.release();
        return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
    }
}