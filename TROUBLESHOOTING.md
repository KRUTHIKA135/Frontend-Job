# Troubleshooting Guide

## Common Issues and Solutions

### 1. Port 3000 Already in Use
**Error:** `EADDRINUSE: address already in use :::3000`

**Solutions:**
```bash
# Option 1: Kill the process using port 3000
npx kill-port 3000

# Option 2: Use a different port
PORT=3001 npm start

# Option 3: Find and kill the process manually
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### 2. Module Not Found Errors
**Error:** `Module not found: Can't resolve './styles/pages.css'`

**Solution:** The CSS import paths have been fixed. Make sure you're using the correct relative paths:
- From pages: `import '../../styles/pages.css'`
- From components: `import '../styles/components.css'`

### 3. React Router Issues
**Error:** `useNavigate() may be used only in the context of a Router component`

**Solution:** Make sure your App.js is wrapped with BrowserRouter in index.js (already done).

### 4. Missing Dependencies
**Error:** `Cannot resolve dependency`

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# Or use yarn instead
yarn install
```

### 5. Import/Export Issues
**Error:** `Attempted import error: 'ManageJobs' is not a default export`

**Solution:** The naming conflict between employer and admin ManageJobs has been fixed. Admin version is now `AdminManageJobs`.

### 6. CSS Not Loading
**Issue:** Styles not appearing

**Solutions:**
- Check if CSS files exist in the correct locations
- Verify import paths are correct
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)

### 7. Mock Data Not Loading
**Issue:** Pages showing "Loading..." indefinitely

**Solution:** This is normal behavior with mock data. The loading will complete after the simulated delay.

## Quick Fix Commands

```bash
# 1. Clean install
rm -rf node_modules package-lock.json
npm install

# 2. Start with different port
PORT=3001 npm start

# 3. Clear npm cache
npm cache clean --force

# 4. Check for errors
npm run build
```

## File Structure Verification

Make sure your project structure looks like this:
```
src/
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── JobCard.js
│   ├── ResumeUpload.js
│   └── NotificationBell.js
├── pages/
│   ├── seeker/
│   ├── employer/
│   ├── admin/
│   └── Home.js
├── services/
│   ├── api.js
│   ├── userService.js
│   ├── jobService.js
│   ├── applicationService.js
│   └── index.js
├── styles/
│   ├── global.css
│   ├── components.css
│   └── pages.css
├── App.js
└── index.js
```

## Still Having Issues?

1. **Check the browser console** for specific error messages
2. **Check the terminal** for build errors
3. **Verify all files exist** in the correct locations
4. **Try running** `npm run build` to check for compilation errors
5. **Restart your development server** completely

## Contact Support

If you're still experiencing issues, please share:
- The exact error message from the terminal
- The error message from the browser console
- Your operating system
- Node.js version (`node --version`)
- npm version (`npm --version`)
