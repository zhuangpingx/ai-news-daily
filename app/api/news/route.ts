import { NextResponse } from 'next/server';
import { getDailyData } from '@/lib/fetchData';

export const dynamic = 'force-dynamic'; // 确保每次请求都重新获取数据
export const revalidate = 3600; // 每1小时重新验证

export async function GET() {
  try {
    const data = await getDailyData();

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch data'
    }, { status: 500 });
  }
}