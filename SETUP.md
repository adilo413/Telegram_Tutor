# 🚀 Telegram Course Platform - Setup Guide

A beautiful, secure platform for distributing educational content through Telegram Mini Apps with advanced content protection.

## ✨ Features

- 🔐 **Secure Admin Authentication** - JWT-based login system
- 📚 **Course Management** - Create, edit, and manage courses
- 🤖 **Telegram Bot Integration** - Automated course distribution
- 🛡️ **Content Protection** - Anti-copy, screenshot protection
- 👥 **Channel Member Verification** - Exclusive access control
- 🎨 **Beautiful Modern UI** - Clean, responsive design
- 📱 **Telegram Mini App** - Native Telegram experience
- 🗄️ **Supabase Database** - Reliable PostgreSQL backend

## 🛠️ Setup Instructions

### 1. Environment Setup

1. Copy the environment template:
   ```bash
   cp env.example .env.local
   ```

2. Update `.env.local` with your actual values:
   - Replace Supabase credentials with your project details
   - Update Telegram bot token and channel information
   - Set a secure JWT secret
   - Configure admin password

### 2. Database Setup

1. Go to [Supabase](https://supabase.com) and create a new project
2. In the SQL Editor, run the contents of `supabase-schema.sql`
3. Update the admin user password hash:
   ```sql
   UPDATE admin_users 
   SET password_hash = '$2a$10$[YOUR_HASHED_PASSWORD]' 
   WHERE username = 'admin';
   ```

### 3. Telegram Bot Setup

1. Create a bot with [@BotFather](https://t.me/botfather)
2. Get your bot token and add it to `.env.local`
3. Create a private channel and add your bot as admin
4. Get the channel chat ID (use @userinfobot)
5. Generate an invite link for your channel

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to access the admin panel.

### 6. Set Up Telegram Webhook (For Production)

After deploying to Vercel, set your bot webhook:

```bash
curl -X POST "https://api.telegram.org/bot[BOT_TOKEN]/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://your-app.vercel.app/api/bot/webhook"}'
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add all environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Update these in your Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL` - Your Vercel app URL
- `NEXT_PUBLIC_API_URL` - Your Vercel app URL
- `NODE_ENV` - Set to "production"

## 📱 Telegram Mini App Setup

1. Go to [@BotFather](https://t.me/botfather)
2. Use `/newapp` command
3. Select your bot
4. Provide app details:
   - **URL**: `https://your-app.vercel.app`
   - **Name**: Your app name
   - **Description**: App description
   - **Photo**: Upload an icon (512x512px)

## 🔧 Usage

### Admin Access

1. Go to `/admin/login`
2. Login with username: `admin` and your configured password
3. Create and manage courses from the dashboard

### Student Access

Students access courses through:
1. Telegram bot commands (`/start`)
2. Course links shared in the private channel
3. Direct mini app access (channel members only)

### Creating Courses

1. Login to admin panel
2. Click "Create Course"
3. Fill in course details
4. Save and optionally send to channel

### Bot Commands

- `/start` - Open the mini app
- `/help` - Show available commands
- `/status` - Check channel membership status

## 🛡️ Security Features

- **Content Protection**: Disables copy/paste, right-click, screenshots
- **Channel Verification**: Real-time membership checking
- **JWT Authentication**: Secure admin sessions
- **Access Logging**: Track course access attempts
- **Environment Security**: Sensitive data in environment variables

## 📊 Database Schema

The platform uses these main tables:
- `admin_users` - Admin authentication
- `courses` - Course content and metadata
- `channel_members` - Channel membership tracking
- `course_access_logs` - Access attempt logging

## 🎨 Customization

### UI Customization
- Update colors in `tailwind.config.js`
- Modify components in `src/components/ui/`
- Customize global styles in `src/app/globals.css`

### Course Subjects
- Update `COURSE_SUBJECTS` in `src/lib/supabase.ts`
- Modify the enum in `supabase-schema.sql`

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**: Ensure all dependencies are installed
2. **Database Connection**: Check Supabase credentials
3. **Bot Not Responding**: Verify bot token and webhook URL
4. **Access Denied**: Check channel membership verification

### Debug Mode

Set `NODE_ENV=development` in `.env.local` for:
- Detailed error messages
- Browser access to admin panel
- Development-specific features

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all environment variables
3. Check Supabase and Telegram bot configurations
4. Review server logs for detailed error messages

---

🎉 **Congratulations!** Your secure Telegram course platform is ready to use!
