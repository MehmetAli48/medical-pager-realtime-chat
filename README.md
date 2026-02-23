📸 Uygulama Ekran Görüntüleri

### 📝 Kayıt Olma Sayfası (Sign Up)

![](./images/kayıt.png)

### 🔐 Giriş Yapma Sayfası (Sign In)

![](./images/giriş.png)

### 💬 Grup Sohbeti & Mesajlaşma Ekranı

![](./images/message.png)

### 👥 Yeni Kanal Oluşturma

![](./images/yenigrup.png)

### 🔎 Kullanıcı Arama & Direkt Mesaj

![](./images/arama.png)


🏥 Medical Pager – Full Stack Realtime Chat Application


🚀 Proje Hakkında

Medical Pager, Full Stack Gerçek Zamanlı Mesajlaşma Uygulamasıdır.

Kullanılan Teknolojiler:

⚛️ React (Frontend)

🌊 Stream (Chat & Veritabanı)

🔐 Twilio (SMS Doğrulama – Opsiyonel)

🟢 Node.js + Express (Backend)

✨ Özellikler

🔐 Kayıt Olma & Giriş Yapma

💬 Direkt Mesajlaşma

👥 Grup Oluşturma

📎 Dosya & Resim Gönderme

⏱ Mesaj Gönderilme Saati

👀 Okundu Bilgisi

😀 Mesajlara Reaksiyon Bırakma

↩️ Mesaja Cevap Verme

📱 SMS Doğrulama (Twilio – Ücretli)

🌊 STREAM KURULUMU

Stream şu işlemleri yapar:

Kullanıcı verilerini tutar

Mesajları saklar

Kanal oluşturur

Reaksiyonları yönetir

Dosya yükleme sağlar

1️⃣ Hesap Oluştur

Site:
https://getstream.io/

Ücretsiz hesap aç.

2️⃣ Uygulama Oluştur

Dashboard → Create App

Size verilecek bilgiler:

API_KEY

API_SECRET

APP_ID

3️⃣ Nereye Yapıştıracağız?
🔹 Server tarafında (.env dosyası)

Server klasörüne .env dosyası oluştur:

PORT=5000
STREAM_API_KEY=buraya_api_key
STREAM_API_SECRET=buraya_api_secret
STREAM_APP_ID=buraya_app_id
TWILIO_ACCOUNT_SID=buraya_twilio_sid
TWILIO_AUTH_TOKEN=buraya_twilio_token
🔹 Client tarafında

Client içinde sadece:

const apiKey = "buraya_api_key"
📱 TWILIO KURULUMU (2FA için)

Site:
https://www.twilio.com/

Hesap oluştur.

Dashboard’dan şunları al:

TWILIO_ACCOUNT_SID

TWILIO_AUTH_TOKEN

Bunları server içindeki .env dosyasına yapıştır.

⚠️ Twilio trial hesapta kısıtlamalar vardır.

🛠 KURULUM
🔹 SERVER

Server klasöründe:

npm install

Eksikse:

npm install bcrypt crypto dotenv express getstream stream-chat nodemon twilio cors

Çalıştır:

npm run dev

Açılacak adres:

http://localhost:5000
🔹 CLIENT

Client klasöründe:

npm install
npm run dev





----------------------------------------------------------------------------




🚀 Overview

Medical Pager is a Full Stack Realtime Chat Application built with:

⚛️ React (Frontend)

🌊 Stream (Chat & Database)

🔐 Twilio (SMS 2FA – Optional)

🟢 Node.js + Express (Backend)

This app allows healthcare teams (or any users) to communicate in real-time using Direct and Group messaging.

✨ Features

🔐 User Registration & Login

💬 Direct Messaging

👥 Group Messaging

📎 File & Image Sharing

⏱ Message Timestamp

👀 Read Receipts

😀 Message Reactions

↩️ Reply to Messages

📱 Optional SMS Verification (Twilio – Paid Service)

🌊 STREAM SETUP (Chat & Database)

Stream handles:

User data

Channels

Messages

Reactions

File uploads

1️⃣ Create Account

Go to:
https://getstream.io/

Create a free account.

2️⃣ Create an App

After login:

Dashboard → Create App

You will receive:

API_KEY

API_SECRET

APP_ID

3️⃣ Where to Put These?
🔹 Server (.env file inside server folder)

Create a .env file:

PORT=5000
STREAM_API_KEY=your_api_key_here
STREAM_API_SECRET=your_api_secret_here
STREAM_APP_ID=your_app_id_here
TWILIO_ACCOUNT_SID=your_twilio_sid_here
TWILIO_AUTH_TOKEN=your_twilio_token_here
🔹 Client

In client side, paste:

const apiKey = "your_api_key_here"

Only API_KEY is needed in client.

📱 TWILIO SETUP (Optional – For SMS 2FA)

Twilio is used for SMS verification.

⚠️ Twilio is a paid service (trial mode has limitations).

1️⃣ Create Account

Go to:
https://www.twilio.com/

Sign up.

2️⃣ Get Credentials

From Twilio Dashboard copy:

TWILIO_ACCOUNT_SID

TWILIO_AUTH_TOKEN

Paste them inside .env in server folder.

🛠 INSTALLATION
🔹 SERVER SETUP

Go to server folder:

npm install

If needed manually:

npm install bcrypt crypto dotenv express getstream stream-chat nodemon twilio cors

Start server:

npm run dev

Server runs at:

http://localhost:5000
🔹 CLIENT SETUP

Go to client folder:

npm install
npm run dev