'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaUpload, FaMusic, FaUtensils, FaImage, FaVideo, FaList } from 'react-icons/fa';

type UploadType = 'song' | 'restaurant' | 'menu' | 'photo' | 'video';

export default function AdminPage() {
  const [uploadType, setUploadType] = useState<UploadType>('song');
  const [formData, setFormData] = useState({
    title: '',
    restaurantId: '',
    description: '',
    lyrics: '',
    price: '',
    category: '',
    name: '',
    address: '',
    phone: '',
    hours: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // ここでAPIにデータを送信
    alert('アップロード機能は開発中です');
  };

  const uploadTypes = [
    { id: 'song', label: '楽曲', icon: FaMusic },
    { id: 'restaurant', label: '店舗', icon: FaUtensils },
    { id: 'menu', label: 'メニュー', icon: FaList },
    { id: 'photo', label: '写真', icon: FaImage },
    { id: 'video', label: '動画', icon: FaVideo },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          管理画面
        </h1>
        <p className="text-gray-400 text-lg">
          楽曲、店舗、メニューなどのコンテンツをアップロード
        </p>
      </motion.div>

      {/* アップロードタイプ選択 */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {uploadTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => setUploadType(type.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                uploadType === type.id
                  ? 'gradient-pink text-white'
                  : 'bg-gray-dark text-gray-400 hover:text-white hover:bg-gray-medium'
              }`}
            >
              <Icon />
              <span>{type.label}</span>
            </button>
          );
        })}
      </div>

      {/* アップロードフォーム */}
      <motion.div
        key={uploadType}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-dark rounded-2xl p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 楽曲アップロード */}
          {uploadType === 'song' && (
            <>
              <div>
                <label className="block text-white font-semibold mb-2">
                  楽曲タイトル
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="特製ハンバーグのリズム"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  店舗
                </label>
                <select
                  name="restaurantId"
                  value={formData.restaurantId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                >
                  <option value="">店舗を選択</option>
                  <option value="1">銀座 音楽食堂</option>
                  <option value="2">渋谷 ビートカフェ</option>
                  <option value="3">六本木 サウンドダイニング</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  説明
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="当店自慢の特製ハンバーグをテーマにした楽曲"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  歌詞
                </label>
                <textarea
                  name="lyrics"
                  value={formData.lyrics}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold font-mono"
                  placeholder="ジューシーなお肉が&#10;焼ける音が響く..."
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  音楽ファイル (.mp3, .wav)
                </label>
                <div className="border-2 border-dashed border-gray-medium rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                  <FaUpload className="text-4xl text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">
                    クリックまたはドラッグしてファイルをアップロード
                  </p>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  カバー画像
                </label>
                <div className="border-2 border-dashed border-gray-medium rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                  <FaImage className="text-4xl text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">
                    クリックまたはドラッグして画像をアップロード
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>
            </>
          )}

          {/* 店舗アップロード */}
          {uploadType === 'restaurant' && (
            <>
              <div>
                <label className="block text-white font-semibold mb-2">
                  店舗名
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="銀座 音楽食堂"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  説明
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="音楽と料理が融合した革新的なレストラン"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  住所
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="東京都中央区銀座1-1-1"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  電話番号
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="03-1234-5678"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  営業時間
                </label>
                <input
                  type="text"
                  name="hours"
                  value={formData.hours}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="11:00-23:00"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  カバー画像
                </label>
                <div className="border-2 border-dashed border-gray-medium rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                  <FaImage className="text-4xl text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">
                    クリックまたはドラッグして画像をアップロード
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>
            </>
          )}

          {/* メニューアップロード */}
          {uploadType === 'menu' && (
            <>
              <div>
                <label className="block text-white font-semibold mb-2">
                  店舗
                </label>
                <select
                  name="restaurantId"
                  value={formData.restaurantId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                >
                  <option value="">店舗を選択</option>
                  <option value="1">銀座 音楽食堂</option>
                  <option value="2">渋谷 ビートカフェ</option>
                  <option value="3">六本木 サウンドダイニング</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  メニュー名
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="特製ハンバーグステーキ"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  説明
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="厳選和牛100%使用、自家製デミグラスソース"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-semibold mb-2">
                    価格（円）
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="2800"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    カテゴリー
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="">選択してください</option>
                    <option value="メイン">メイン</option>
                    <option value="前菜">前菜</option>
                    <option value="パスタ">パスタ</option>
                    <option value="デザート">デザート</option>
                    <option value="ドリンク">ドリンク</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  料理写真
                </label>
                <div className="border-2 border-dashed border-gray-medium rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                  <FaImage className="text-4xl text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">
                    クリックまたはドラッグして画像をアップロード
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>
            </>
          )}

          {/* 写真・動画アップロード */}
          {(uploadType === 'photo' || uploadType === 'video') && (
            <>
              <div>
                <label className="block text-white font-semibold mb-2">
                  店舗
                </label>
                <select
                  name="restaurantId"
                  value={formData.restaurantId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                >
                  <option value="">店舗を選択</option>
                  <option value="1">銀座 音楽食堂</option>
                  <option value="2">渋谷 ビートカフェ</option>
                  <option value="3">六本木 サウンドダイニング</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  {uploadType === 'photo' ? '写真' : '動画'}
                </label>
                <div className="border-2 border-dashed border-gray-medium rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                  {uploadType === 'photo' ? (
                    <FaImage className="text-4xl text-gray-500 mx-auto mb-3" />
                  ) : (
                    <FaVideo className="text-4xl text-gray-500 mx-auto mb-3" />
                  )}
                  <p className="text-gray-400">
                    クリックまたはドラッグしてファイルをアップロード
                  </p>
                  <input
                    type="file"
                    accept={uploadType === 'photo' ? 'image/*' : 'video/*'}
                    className="hidden"
                  />
                </div>
              </div>
            </>
          )}

          {/* 送信ボタン */}
          <button
            type="submit"
            className="w-full py-4 gradient-pink text-white font-bold text-lg rounded-lg hover:scale-105 transition-transform"
          >
            <div className="flex items-center justify-center gap-2">
              <FaUpload />
              <span>アップロード</span>
            </div>
          </button>
        </form>
      </motion.div>
    </div>
  );
}
