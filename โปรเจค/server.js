const express = require('express');
const line = require('@line/bot-sdk');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();

// ข้อมูลการตั้งค่า LINE Messaging API
const lineConfig = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN || 'Kh804cnONoXnp2HDCM2WbC+rwhn6gnDmwoLfKwpnPeaj2kuetU5GsH9+k8vnPXNkpUTk5+aFNi8jUZXCLXOsatp1AcImtTfg/qYWoHC7X+cOgMYra9m8QNjHICUleOwht5Tyg7ughqyvlN7jeX5EFwdB04t89/1O/w1cDnyilFU=',
  channelSecret: process.env.LINE_CHANNEL_SECRET || '8f75bb324b46d5b9011e93f0a507af48'
};

// สร้าง Client แบบรองรับทั้ง SDK เวอร์ชันใหม่และเก่า
const lineClient = line.messagingApi 
  ? new line.messagingApi.MessagingApiClient({ channelAccessToken: lineConfig.channelAccessToken })
  : new line.Client(lineConfig);

// ข้อมูลการเชื่อมต่อ Supabase
const SUPABASE_URL = 'https://draoiczgmkhywyyakdgz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyYW9pY3pnbWtoeXd5eWFrZGd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ2NDgzMTIsImV4cCI6MjEwMDIyNDMxMn0.i9bFmNlX08y8mRurD5E5ra_S2QvN97NkFpDd1uLbYts';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ข้ามหน้าเตือน ngrok
app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
});

// เปิดให้เข้าถึงไฟล์ HTML (index.html, status.html)
app.use(express.static(__dirname));

// Route รับ Webhook จาก LINE OA
app.post('/webhook', line.middleware(lineConfig), async (req, res) => {
  try {
    const events = req.body.events;
    for (let event of events) {
      if (event.type === 'message') {
        console.log('มีข้อความทักเข้ามา:', event.message.text);
      }
    }
    res.status(200).send('OK');
  } catch (err) {
    console.error('Webhook Error:', err);
    res.status(500).end();
  }
});

// รัน Server ที่ Port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});