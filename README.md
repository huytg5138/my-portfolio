# ProFile - Trang giới thiệu bản thân

Website portfolio cá nhân được xây dựng với Bootstrap 5.3, Font Awesome và JavaScript thuần.

## 🎯 Tính năng

- ✨ Responsive design (mobile, tablet, desktop)
- 🌓 Dark/Light mode với localStorage
- 🎨 Hiệu ứng animation mượt mà
- 📱 SEO-friendly với meta tags
- ⚡ Tối ưu hiệu suất
- 🎭 Typed text effect
- 🔄 Smooth scroll navigation

## 🛠️ Công nghệ

- **HTML5, CSS3, JavaScript**
- **Bootstrap 5.3** - Framework CSS
- **Font Awesome 6** - Icons
- **EmailJS** - Gửi email từ form liên hệ (sẽ tích hợp)

## 📁 Cấu trúc dự án

```
profile/
├── index.html              # Trang chủ
├── about.html              # Trang về tôi
├── projects.html           # Trang dự án
├── contact.html            # Trang liên hệ
├── assets/
│   ├── css/
│   │   └── style.css       # CSS tùy chỉnh
│   ├── js/
│   │   └── main.js         # JavaScript chính
│   ├── images/             # Thư mục hình ảnh
│   └── fonts/              # Thư mục fonts tùy chỉnh
├── components/
│   ├── header.html         # Component header
│   └── footer.html         # Component footer
└── README.md               # File này
```

## 🚀 Cài đặt và sử dụng

### Cách 1: Mở trực tiếp
1. Clone hoặc download repository
2. Mở file `index.html` trong trình duyệt

### Cách 2: Sử dụng Live Server (VSCode)
1. Cài đặt extension "Live Server" trong VSCode
2. Click chuột phải vào `index.html`
3. Chọn "Open with Live Server"

### Cách 3: Deploy lên hosting
- **GitHub Pages**: Push code lên GitHub và bật GitHub Pages
- **Vercel**: Import repository và deploy
- **Netlify**: Drag & drop thư mục vào Netlify

## 📝 Tùy chỉnh

### Thay đổi thông tin cá nhân
1. Mở `index.html`
2. Tìm và thay đổi:
   - Tên: `[Tên của bạn]`
   - Ảnh đại diện: Thêm file `avatar.jpg` vào `assets/images/`
   - Social links: Cập nhật href trong social-links section

### Thay đổi màu sắc
1. Mở `assets/css/style.css`
2. Chỉnh sửa biến CSS trong `:root`:
```css
:root {
    --primary-color: #0d6efd; /* Màu chính */
    --transition-speed: 0.3s;  /* Tốc độ chuyển đổi */
}
```

### Thay đổi text typed effect
1. Mở `assets/js/main.js`
2. Tìm mảng `textArray` và chỉnh sửa:
```javascript
const textArray = [
    'Web Developer',
    'UI/UX Designer',
    'Frontend Engineer',
    'Creative Thinker'
];
```

## 🎨 Theme Dark/Light Mode

Theme được lưu tự động vào `localStorage` và áp dụng khi người dùng quay lại.

**Chuyển đổi theme:**
- Click vào icon mặt trăng/mặt trời trên navigation bar

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 991px
- **Desktop**: ≥ 992px

## 🔜 Tính năng sắp tới

- [ ] Trang About hoàn chỉnh
- [ ] Trang Projects với filter
- [ ] Form Contact tích hợp EmailJS
- [ ] Blog section
- [ ] Multilingual support (VI/EN)
- [ ] PWA support
- [ ] Loading animation

## 📄 License

MIT License - Tự do sử dụng cho dự án cá nhân và thương mại

## 👨‍💻 Tác giả

[Tên của bạn] - [Email của bạn]

## 🙏 Credits

- Bootstrap 5.3
- Font Awesome 6
- Google Fonts
- GitHub Copilot
