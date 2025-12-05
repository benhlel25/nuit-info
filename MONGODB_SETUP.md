# MongoDB Installation Options

## ⚠️ MongoDB Not Installed

The MERN application requires MongoDB. Choose one of these options:

## Option 1: Install MongoDB Locally

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Download for Windows
   - Run the installer

2. **Start MongoDB**
   ```powershell
   mongod
   ```

3. **Seed the database**
   ```powershell
   cd server
   npm run seed
   ```

## Option 2: Use MongoDB Atlas (Cloud - Free)

1. Create free account at https://mongodb.com/atlas
2. Create a cluster
3. Get your connection string
4. Update `server/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nird
   ```

## Option 3: Frontend Only (No Database)

Launch just the React frontend to see the design:
```powershell
cd client
npm run dev
```
Note: API data won't load without MongoDB.
