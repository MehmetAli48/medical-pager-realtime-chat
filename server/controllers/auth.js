const bcrypt = require('bcrypt');
const { connect } = require('getstream'); // token için
const { StreamChat } = require('stream-chat'); // kullanıcı eklemek için
const crypto = require('crypto');

require('dotenv').config();

const api_key = process.env.STREAM_API_KEY;
const api_secret = process.env.STREAM_API_SECRET;
const app_id = process.env.STREAM_APP_ID;

// ------------------------ SIGNUP ------------------------
const signup = async (req, res) => {
  try {
    const { fullName, username, password, phoneNumber } = req.body;
    const userId = crypto.randomBytes(16).toString('hex');

    // StreamChat client sadece kullanıcı eklemek için
    const serverClient = StreamChat.getInstance(api_key, api_secret);

    // Şifreyi hashle
    const hashedPassword = await bcrypt.hash(password, 10);

    // Kullanıcıyı ekle
    await serverClient.upsertUser({
      id: userId,
      name: username,
      fullName,
      phoneNumber,
      hashedPassword,
      role: "admin",
    });

    console.log("Yeni kullanıcı objesi:", {
      id: userId,
      username,
      fullName,
      phoneNumber,
      hashedPassword
    });

    // Token signup'ta oluşturulmuyor
    res.status(200).json({ message: "User created successfully", userId, username, fullName, phoneNumber });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};

// ------------------------ LOGIN ------------------------
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Kullanıcıyı çekmek için StreamChat client
    const serverClient = StreamChat.getInstance(api_key, api_secret);

    const { users } = await serverClient.queryUsers({ name: username });

    if (!users.length) return res.status(400).json({ message: 'User not found' });

    if (!users[0].hashedPassword) {
      return res.status(400).json({ message: 'Password not set for this user' });
    }

    // Şifreyi karşılaştır
    const success = await bcrypt.compare(password, users[0].hashedPassword);

    if (!success) return res.status(400).json({ message: 'Incorrect password' });
    console.log("TOKEN USER ID:", users[0].id);
    // Token login sırasında oluşturuluyor
    const tokenClient = connect(api_key, api_secret, app_id);
    const token = tokenClient.createUserToken(users[0].id);

    res.status(200).json({
      token,
      fullName: users[0].fullName,
      username,
      userId: users[0].id,
      phoneNumber: users[0].phoneNumber
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};

module.exports = { signup, login };