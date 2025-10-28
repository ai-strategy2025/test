import { NextRequest, NextResponse } from 'next/server';
import { mockSongs } from '@/lib/data';

export async function POST(request: NextRequest) {
  try {
    const { songId } = await request.json();

    if (!songId) {
      return NextResponse.json(
        { error: 'Song ID is required' },
        { status: 400 }
      );
    }

    // 実際のデータベースでは、ここで再生数を更新します
    // 現在はモックデータを使用しているため、ログのみ出力
    const song = mockSongs.find(s => s.id === songId);

    if (!song) {
      return NextResponse.json(
        { error: 'Song not found' },
        { status: 404 }
      );
    }

    // データベースに保存する代わりに、ログを出力
    console.log(`Play count incremented for song: ${song.title} (ID: ${songId})`);

    // 実際のデータベース実装例:
    // await prisma.song.update({
    //   where: { id: songId },
    //   data: { playCount: { increment: 1 } }
    // });

    return NextResponse.json({
      success: true,
      message: 'Play count incremented',
      songId,
    });
  } catch (error) {
    console.error('Error incrementing play count:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
