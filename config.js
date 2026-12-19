// ================================================================
// CẤU HÌNH KẾT NỐI SUPABASE — chỉ cần sửa 2 dòng bên dưới
// Lấy ở Supabase > Project Settings > API Keys (hoặc Data API):
//   SUPABASE_URL : Project URL, dạng https://xxxxxxxx.supabase.co
//   SUPABASE_KEY : Publishable key (sb_publishable_...) hoặc anon key
// Hai giá trị này được phép công khai; bảng dữ liệu đã khoá chỉ cho GỬI bài.
// TUYỆT ĐỐI không dán service_role / secret key vào đây.
// ================================================================
window.INTERTU_CONFIG = {
  SUPABASE_URL: 'https://vevyjraoheyoarepiwts.supabase.co/rest/v1/',
  SUPABASE_KEY: 'sb_publishable_rvGLmCXFtBFgA9DJ2ndD6w_Beb6tswn',
};
if (/^DAN_/.test(window.INTERTU_CONFIG.SUPABASE_URL)) window.INTERTU_CONFIG = {};
