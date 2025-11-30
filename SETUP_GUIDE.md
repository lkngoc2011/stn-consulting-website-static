# STN Website - Marketing & Analytics Setup Guide

Hướng dẫn chi tiết cách thiết lập EmailJS, Google Analytics, Facebook Pixel và Tawk.to cho website STN.

---

## 📧 1. EmailJS - Gửi Form qua Email

EmailJS cho phép gửi email trực tiếp từ JavaScript mà không cần backend server.

### Bước 1: Đăng ký tài khoản

1. Truy cập: https://www.emailjs.com/
2. Click **Sign Up** (miễn phí cho 200 email/tháng)
3. Xác nhận email

### Bước 2: Tạo Email Service

1. Đăng nhập vào EmailJS Dashboard
2. Vào **Email Services** → **Add New Service**
3. Chọn email provider (Gmail, Outlook, Yahoo, etc.)
4. Kết nối tài khoản email của bạn
5. Copy **Service ID** (ví dụ: `service_abc123`)

### Bước 3: Tạo Email Template

1. Vào **Email Templates** → **Create New Template**
2. Thiết kế template với các biến:

```
Subject: Liên hệ mới từ {{from_name}}

Nội dung:
Tên: {{from_name}}
Email: {{from_email}}
Điện thoại: {{phone}}

Tin nhắn:
{{message}}

---
Email này được gửi từ website STN Global
```

3. Copy **Template ID** (ví dụ: `template_xyz789`)

### Bước 4: Lấy Public Key

1. Vào **Account** → **General**
2. Copy **Public Key** (ví dụ: `user_aBcDeFgHiJkLmN`)

### Bước 5: Cập nhật Website

Mở file `index.html` và thay thế:

```html
<!-- Dòng 540 -->
<script type="text/javascript">
  (function(){
    emailjs.init({
      publicKey: "YOUR_EMAILJS_PUBLIC_KEY", // ← Thay bằng Public Key của bạn
    });
  })();
</script>
```

Mở file `script.js` và thay thế (dòng 257):

```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
//           ↑ Service ID      ↑ Template ID
```

**Ví dụ:**
```javascript
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

### ✅ Test EmailJS

1. Mở website trong browser
2. Điền form liên hệ
3. Click "Gửi thông tin"
4. Kiểm tra email của bạn

---

## 📊 2. Google Analytics - Theo dõi Traffic

### Bước 1: Tạo tài khoản Google Analytics

1. Truy cập: https://analytics.google.com/
2. Đăng nhập bằng tài khoản Google
3. Click **Start measuring**

### Bước 2: Thiết lập Property

1. **Account name**: STN Global
2. **Property name**: STN Website
3. **Time zone**: Vietnam (GMT+7)
4. **Currency**: Vietnamese Dong (VND)

### Bước 3: Thiết lập Data Stream

1. Chọn **Web**
2. **Website URL**: https://yourdomain.com (hoặc localhost để test)
3. **Stream name**: STN Website
4. Click **Create stream**

### Bước 4: Lấy Measurement ID

Sau khi tạo stream, bạn sẽ thấy **Measurement ID** (format: `G-XXXXXXXXXX`)

**Ví dụ:** `G-ABC123XYZ`

### Bước 5: Cập nhật Website

Mở file `index.html` và thay thế (dòng 16 và 21):

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC123XYZ"></script>
<!--                                                              ↑ Measurement ID -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ABC123XYZ'); <!-- ↑ Measurement ID -->
</script>
```

### ✅ Test Google Analytics

1. Mở website trong browser
2. Vào Google Analytics Dashboard
3. Click **Realtime** → Bạn sẽ thấy 1 active user (chính bạn)

### 📈 Các Events được track:

- ✅ Page views (tự động)
- ✅ CTA button clicks
- ✅ Service card views
- ✅ Form submissions
- ✅ Phone/Email clicks
- ✅ Social media clicks

---

## 📘 3. Facebook Pixel - Marketing Tracking

### Bước 1: Tạo Facebook Pixel

1. Truy cập: https://business.facebook.com/
2. Vào **Events Manager**
3. Click **Connect Data Sources** → **Web** → **Facebook Pixel**
4. Đặt tên: "STN Website Pixel"
5. Click **Create Pixel**

### Bước 2: Lấy Pixel ID

Sau khi tạo, bạn sẽ thấy **Pixel ID** (15-16 số)

**Ví dụ:** `123456789012345`

### Bước 3: Cập nhật Website

Mở file `index.html` và thay thế (dòng 33 và 38):

```html
<!-- Facebook Pixel Code -->
<script>
  // ... code ...
  fbq('init', '123456789012345'); <!-- ↑ Pixel ID -->
  fbq('track', 'PageView');
</script>
<noscript>
  <img height="1" width="1" style="display:none" 
       src="https://www.facebook.com/tr?id=123456789012345&ev=PageView&noscript=1"/>
       <!--                                ↑ Pixel ID -->
</noscript>
```

### ✅ Test Facebook Pixel

**Cách 1: Facebook Pixel Helper (Chrome Extension)**
1. Cài extension: https://chrome.google.com/webstore (tìm "Facebook Pixel Helper")
2. Mở website
3. Click icon extension → Sẽ hiện Pixel ID nếu hoạt động

**Cách 2: Events Manager**
1. Vào Facebook Events Manager
2. Click **Test Events**
3. Mở website → Sẽ thấy events realtime

### 📊 Các Events được track:

- ✅ PageView (tự động)
- ✅ Lead (CTA clicks)
- ✅ Contact (form submission, phone, email)
- ✅ ViewContent (service cards)

---

## 💬 4. Tawk.to - Live Chat Widget

### Bước 1: Đăng ký Tawk.to

1. Truy cập: https://www.tawk.to/
2. Click **Sign Up Free**
3. Xác nhận email

### Bước 2: Tạo Property

1. Đăng nhập vào Dashboard
2. Click **Add Property**
3. **Property name**: STN Global
4. **Website URL**: https://yourdomain.com

### Bước 3: Lấy Widget Code

1. Vào **Administration** → **Channels** → **Chat Widget**
2. Click **Direct Chat Link**
3. Bạn sẽ thấy code như:

```javascript
https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
```

**Ví dụ:**
- Property ID: `5f1a2b3c4d5e6f7g8h9i0j`
- Widget ID: `default`

### Bước 4: Cập nhật Website

Mở file `index.html` và thay thế (dòng 554):

```html
<!-- Tawk.to Live Chat -->
<script type="text/javascript">
  var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
  (function(){
    var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
    s1.async=true;
    s1.src='https://embed.tawk.to/5f1a2b3c4d5e6f7g8h9i0j/default';
    <!--                              ↑ Property ID        ↑ Widget ID -->
    s1.charset='UTF-8';
    s1.setAttribute('crossorigin','*');
    s0.parentNode.insertBefore(s1,s0);
  })();
</script>
```

### Bước 5: Tùy chỉnh Widget

1. Vào **Administration** → **Chat Widget**
2. Tùy chỉnh:
   - **Widget color**: Chọn màu xanh (#0066CC) hoặc cam (#FF8C00) để khớp logo
   - **Widget position**: Bottom right
   - **Welcome message**: "Xin chào! Chúng tôi có thể giúp gì cho bạn?"
   - **Offline message**: "Chúng tôi hiện offline. Vui lòng để lại tin nhắn!"

### Bước 6: Cài App Mobile (Optional)

1. Download Tawk.to app (iOS/Android)
2. Đăng nhập
3. Nhận thông báo khi có khách chat

### ✅ Test Tawk.to

1. Mở website trong browser
2. Bạn sẽ thấy chat widget ở góc phải màn hình
3. Click để test chat
4. Kiểm tra Dashboard để thấy message

---

## 🎯 Tóm tắt - Các ID cần thay thế

| Service | File | Dòng | Placeholder | Thay bằng |
|---------|------|------|-------------|-----------|
| **EmailJS** | index.html | 547 | `YOUR_EMAILJS_PUBLIC_KEY` | Public Key từ EmailJS |
| **EmailJS** | script.js | 257 | `YOUR_SERVICE_ID` | Service ID từ EmailJS |
| **EmailJS** | script.js | 257 | `YOUR_TEMPLATE_ID` | Template ID từ EmailJS |
| **Google Analytics** | index.html | 16, 21 | `GA_MEASUREMENT_ID` | Measurement ID (G-XXXXXXXXXX) |
| **Facebook Pixel** | index.html | 33, 38 | `YOUR_PIXEL_ID` | Pixel ID (15-16 số) |
| **Tawk.to** | index.html | 554 | `YOUR_TAWK_PROPERTY_ID` | Property ID từ Tawk.to |
| **Tawk.to** | index.html | 554 | `YOUR_TAWK_WIDGET_ID` | Widget ID (thường là `default`) |

---

## 🔍 Checklist Hoàn Thành

### EmailJS
- [ ] Đăng ký tài khoản EmailJS
- [ ] Tạo Email Service và kết nối email
- [ ] Tạo Email Template
- [ ] Copy Public Key, Service ID, Template ID
- [ ] Cập nhật vào index.html và script.js
- [ ] Test gửi form

### Google Analytics
- [ ] Tạo Google Analytics account
- [ ] Tạo Property và Data Stream
- [ ] Copy Measurement ID
- [ ] Cập nhật vào index.html
- [ ] Test tracking trong Realtime

### Facebook Pixel
- [ ] Tạo Facebook Business Manager
- [ ] Tạo Facebook Pixel
- [ ] Copy Pixel ID
- [ ] Cập nhật vào index.html
- [ ] Test với Pixel Helper extension

### Tawk.to
- [ ] Đăng ký Tawk.to
- [ ] Tạo Property
- [ ] Copy Property ID và Widget ID
- [ ] Cập nhật vào index.html
- [ ] Tùy chỉnh màu sắc widget
- [ ] Test chat widget

---

## 🚀 Sau khi Setup

### 1. Test toàn bộ

```bash
# Mở website
cd C:\Users\elexngo\.gemini\antigravity\scratch\stn-consulting-website
Start-Process index.html
```

**Kiểm tra:**
- ✅ Chat widget hiện ở góc phải
- ✅ Điền form và gửi → Nhận email
- ✅ Google Analytics Realtime có 1 user
- ✅ Facebook Pixel Helper hiện icon xanh

### 2. Monitoring

**Google Analytics Dashboard:**
- Realtime: Xem traffic hiện tại
- Acquisition: Nguồn traffic (Google, Facebook, Direct)
- Behavior: Trang nào được xem nhiều nhất
- Events: CTA clicks, form submissions

**Facebook Events Manager:**
- Test Events: Xem events realtime
- Events: Tổng hợp events theo ngày
- Conversions: Tạo custom conversions

**Tawk.to Dashboard:**
- Monitor: Xem visitors online
- History: Lịch sử chat
- Triggers: Tự động gửi message

### 3. Tối ưu hóa

**A/B Testing:**
- Test màu sắc CTA buttons
- Test vị trí form
- Test nội dung heading

**Remarketing:**
- Tạo Facebook Custom Audience từ Pixel data
- Chạy ads cho người đã xem services
- Retarget người điền form nhưng chưa gửi

---

## 💰 Chi phí

| Service | Free Tier | Paid Plan |
|---------|-----------|-----------|
| **EmailJS** | 200 emails/tháng | $15/tháng (1000 emails) |
| **Google Analytics** | Miễn phí | Miễn phí |
| **Facebook Pixel** | Miễn phí | Miễn phí (trả tiền cho ads) |
| **Tawk.to** | Miễn phí | $19/tháng (remove branding) |

**Tổng chi phí:** $0/tháng (với free tiers)

---

## 🆘 Troubleshooting

### EmailJS không gửi được email

**Nguyên nhân:**
- Sai Public Key, Service ID, hoặc Template ID
- Email service chưa verify
- Vượt quota 200 emails/tháng

**Giải pháp:**
1. Kiểm tra lại IDs trong code
2. Verify email trong EmailJS dashboard
3. Xem logs trong EmailJS → History

### Google Analytics không track

**Nguyên nhân:**
- Sai Measurement ID
- Ad blocker chặn script
- Chưa đợi đủ thời gian (delay 24-48h cho reports)

**Giải pháp:**
1. Kiểm tra Measurement ID
2. Tắt ad blocker
3. Xem Realtime (không bị delay)

### Facebook Pixel không hoạt động

**Nguyên nhân:**
- Sai Pixel ID
- Ad blocker chặn
- Privacy mode của browser

**Giải pháp:**
1. Dùng Facebook Pixel Helper extension
2. Tắt ad blocker
3. Test ở incognito mode

### Tawk.to widget không hiện

**Nguyên nhân:**
- Sai Property ID hoặc Widget ID
- Script bị chặn
- Conflict với CSS

**Giải pháp:**
1. Kiểm tra lại IDs
2. Xem Console có lỗi không
3. Test ở browser khác

---

## 📞 Support

Nếu gặp vấn đề, liên hệ support:

- **EmailJS**: https://www.emailjs.com/docs/
- **Google Analytics**: https://support.google.com/analytics/
- **Facebook Pixel**: https://www.facebook.com/business/help/
- **Tawk.to**: https://help.tawk.to/

---

## ✨ Hoàn thành!

Sau khi setup xong tất cả, website STN sẽ có:

✅ **Form gửi email tự động** (EmailJS)  
✅ **Theo dõi traffic chi tiết** (Google Analytics)  
✅ **Tracking cho Facebook Ads** (Facebook Pixel)  
✅ **Live chat 24/7** (Tawk.to)  

Website của bạn giờ đã professional và sẵn sàng cho marketing! 🚀
