# 🚀 STN Website - Quick Setup Card

## Các ID cần thay thế trong code

### 📧 EmailJS (3 IDs)

**File: `index.html` (dòng 547)**
```javascript
publicKey: "YOUR_EMAILJS_PUBLIC_KEY"
```

**File: `script.js` (dòng 257)**
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

**Lấy từ đâu?**
1. Đăng ký: https://www.emailjs.com/
2. Public Key: Account → General
3. Service ID: Email Services → Add Service
4. Template ID: Email Templates → Create Template

---

### 📊 Google Analytics (1 ID)

**File: `index.html` (dòng 16 và 21)**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```
```javascript
gtag('config', 'GA_MEASUREMENT_ID');
```

**Lấy từ đâu?**
1. Đăng ký: https://analytics.google.com/
2. Tạo Property → Web Stream
3. Copy Measurement ID (format: G-XXXXXXXXXX)

---

### 📘 Facebook Pixel (1 ID)

**File: `index.html` (dòng 33 và 38)**
```javascript
fbq('init', 'YOUR_PIXEL_ID');
```
```html
<img src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/>
```

**Lấy từ đâu?**
1. Đăng ký: https://business.facebook.com/
2. Events Manager → Create Pixel
3. Copy Pixel ID (15-16 số)

---

### 💬 Tawk.to (2 IDs)

**File: `index.html` (dòng 554)**
```javascript
s1.src='https://embed.tawk.to/YOUR_TAWK_PROPERTY_ID/YOUR_TAWK_WIDGET_ID';
```

**Lấy từ đâu?**
1. Đăng ký: https://www.tawk.to/
2. Add Property
3. Administration → Channels → Direct Chat Link
4. Property ID: phần đầu URL
5. Widget ID: phần sau (thường là `default`)

---

## ⚡ Quick Commands

### Mở website
```powershell
cd C:\Users\elexngo\.gemini\antigravity\scratch\stn-consulting-website
Start-Process index.html
```

### Tìm và thay thế IDs
```powershell
# Tìm tất cả placeholders
Get-ChildItem -Recurse -Include *.html,*.js | Select-String "YOUR_"
```

---

## ✅ Test Checklist

- [ ] EmailJS: Gửi form → Nhận email
- [ ] Google Analytics: Realtime → Thấy 1 user
- [ ] Facebook Pixel: Pixel Helper → Icon xanh
- [ ] Tawk.to: Widget hiện góc phải

---

## 📞 Quick Links

- EmailJS Dashboard: https://dashboard.emailjs.com/
- Google Analytics: https://analytics.google.com/
- Facebook Events Manager: https://business.facebook.com/events_manager2
- Tawk.to Dashboard: https://dashboard.tawk.to/

---

## 💡 Pro Tips

1. **Test trước khi deploy**: Dùng localhost hoặc test domain
2. **Backup IDs**: Lưu tất cả IDs vào file riêng
3. **Monitor hàng ngày**: Check analytics mỗi sáng
4. **Respond nhanh**: Trả lời chat trong 5 phút

---

**Xem hướng dẫn chi tiết:** [SETUP_GUIDE.md](SETUP_GUIDE.md)
