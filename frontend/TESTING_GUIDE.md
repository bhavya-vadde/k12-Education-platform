# 🧪 Dashboard Testing Guide

## Quick Start

### 1. Start the Backend
```bash
cd backend
npm start
```

Backend should be running on: `http://localhost:5000`

### 2. Start the Frontend
```bash
cd frontend
npm run dev
```

Frontend should be running on: `http://localhost:3000`

---

## 📋 Test Scenarios

### Test 1: Student Dashboard

**Steps:**
1. Go to `http://localhost:3000/login`
2. Click on "Student" login option
3. Register a new student or use existing credentials:
   - Email: `student@test.com`
   - Password: `Test@123`
   - Role: Student
   - Grade: 8
4. Click "Sign In as Student"

**Expected Result:**
- ✅ Redirects to `/dashboard/student`
- ✅ Shows welcome message with student name
- ✅ Displays quick stats (courses, completed, assignments, average)
- ✅ Shows courses with progress bars
- ✅ Shows upcoming assignments
- ✅ Navbar shows "Dashboard" link
- ✅ Profile icon shows student name and "student" badge

---

### Test 2: Teacher Dashboard

**Steps:**
1. Logout if logged in
2. Go to `http://localhost:3000/login`
3. Click on "Teacher" login option
4. Register or use existing credentials:
   - Email: `teacher@test.com`
   - Password: `Test@123`
   - Role: Teacher
   - Phone: +1234567890
5. Click "Sign In as Teacher"

**Expected Result:**
- ✅ Redirects to `/dashboard/teacher`
- ✅ Shows "Professor [name]" welcome message
- ✅ Displays teacher stats (students, classes, assignments, reviews)
- ✅ Shows class list with schedules
- ✅ Shows recent submissions
- ✅ Shows today's schedule
- ✅ Navbar shows "Dashboard" link
- ✅ Profile icon shows teacher name and "teacher" badge

---

### Test 3: Parent Dashboard

**Steps:**
1. Logout if logged in
2. Go to `http://localhost:3000/login`
3. Click on "Parent" login option
4. Register or use existing credentials:
   - Email: `parent@test.com`
   - Password: `Test@123`
   - Role: Parent
   - Phone: +0987654321
5. Click "Sign In as Parent"

**Expected Result:**
- ✅ Redirects to `/dashboard/parent`
- ✅ Shows welcome message with parent name
- ✅ Displays parent stats (children, performance, events, notifications)
- ✅ Shows children's progress with subject scores
- ✅ Shows recent achievements
- ✅ Shows upcoming events
- ✅ Shows teacher messages
- ✅ Navbar shows "Dashboard" link
- ✅ Profile icon shows parent name and "parent" badge

---

## 🔍 Navigation Tests

### Test 4: Dashboard Link in Navbar

**Steps:**
1. Login as any role
2. Look at the navigation bar

**Expected Result:**
- ✅ "Dashboard" link appears in navigation bar (between logo and "Programs")
- ✅ Clicking "Dashboard" takes you to role-specific dashboard
- ✅ Dashboard link is visible on desktop
- ✅ Dashboard link is visible on mobile menu

---

### Test 5: Profile Dropdown

**Steps:**
1. Login as any role
2. Click on the profile icon/name in the navbar

**Expected Result:**
- ✅ Dropdown menu appears
- ✅ Shows "🏠 Dashboard" link at top
- ✅ Shows user details (email, grade/age)
- ✅ Shows "Logout" button at bottom
- ✅ Clicking "Dashboard" navigates to dashboard
- ✅ Clicking "Logout" logs out and redirects to homepage

---

### Test 6: Mobile Navigation

**Steps:**
1. Login as any role
2. Resize browser to mobile view (or use DevTools mobile emulation)
3. Click the hamburger menu

**Expected Result:**
- ✅ Mobile menu opens
- ✅ "Dashboard" link appears at the top
- ✅ Profile section shows user name and role
- ✅ All navigation links are accessible
- ✅ Logout button works

---

## 🔐 Security Tests

### Test 7: Route Protection

**Steps:**
1. Logout completely
2. Try to access directly:
   - `http://localhost:3000/dashboard/student`
   - `http://localhost:3000/dashboard/teacher`
   - `http://localhost:3000/dashboard/parent`

**Expected Result:**
- ✅ All routes redirect to login page
- ✅ Shows loading spinner briefly
- ✅ No dashboard content is visible

---

### Test 8: Role-Based Access

**Steps:**
1. Login as Student
2. Try to access:
   - `http://localhost:3000/dashboard/teacher`
   - `http://localhost:3000/dashboard/parent`

**Expected Result:**
- ✅ Automatically redirects to `/dashboard/student`
- ✅ Same behavior for teacher/parent accessing wrong dashboards

---

### Test 9: Session Persistence

**Steps:**
1. Login as any role
2. Refresh the page (F5)
3. Close and reopen the browser tab
4. Navigate to different pages and back

**Expected Result:**
- ✅ User stays logged in after refresh
- ✅ Dashboard remains accessible
- ✅ Profile icon persists in navbar
- ✅ User data is preserved

---

## 🎨 UI/UX Tests

### Test 10: Responsive Design

**Test on different screen sizes:**
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

**Expected Result:**
- ✅ All dashboards are responsive
- ✅ Cards stack properly on mobile
- ✅ Text remains readable
- ✅ Buttons are clickable
- ✅ No horizontal scrolling

---

### Test 11: Visual Design

**Check each dashboard:**

**Student Dashboard:**
- ✅ Blue-green gradient theme
- ✅ Quick stats cards with gradient backgrounds
- ✅ Progress bars animate smoothly
- ✅ Hover effects work on cards
- ✅ Icons are visible and properly sized

**Teacher Dashboard:**
- ✅ Purple-blue gradient theme
- ✅ Class cards show all information
- ✅ Schedule shows time and room numbers
- ✅ Quick action buttons are clickable

**Parent Dashboard:**
- ✅ Green-blue gradient theme
- ✅ Children's progress shows trend indicators
- ✅ Achievement icons display correctly
- ✅ Messages show unread indicators

---

## 🐛 Edge Case Tests

### Test 12: Missing Data

**Steps:**
1. Create a user without optional fields
   - Student without grade
   - Parent without phone

**Expected Result:**
- ✅ Dashboard still loads
- ✅ Shows "N/A" for missing data
- ✅ No errors in console

---

### Test 13: Long Names

**Steps:**
1. Create a user with a very long name
   - Name: "Christopher Alexander Montgomery-Wellington"

**Expected Result:**
- ✅ Name displays correctly in navbar
- ✅ Name doesn't overflow in profile dropdown
- ✅ Welcome message handles long names

---

### Test 14: Multiple Logins

**Steps:**
1. Login as Student in one browser
2. Login as Teacher in another browser (or incognito)

**Expected Result:**
- ✅ Both sessions work independently
- ✅ Each shows correct dashboard
- ✅ No session conflicts

---

## 🔄 Logout Tests

### Test 15: Logout Functionality

**Steps:**
1. Login as any role
2. Click profile icon
3. Click "Logout"

**Expected Result:**
- ✅ Redirects to homepage
- ✅ Profile icon disappears
- ✅ "Sign In" button appears
- ✅ Dashboard link disappears
- ✅ Cannot access dashboard pages anymore
- ✅ localStorage is cleared

---

## 📊 Test Results Checklist

### Student Dashboard
- [ ] Login successful
- [ ] Dashboard loads
- [ ] All stats display
- [ ] Courses show progress
- [ ] Assignments list visible
- [ ] Videos section works
- [ ] Navigation functional

### Teacher Dashboard
- [ ] Login successful
- [ ] Dashboard loads
- [ ] All stats display
- [ ] Classes list shows
- [ ] Submissions visible
- [ ] Schedule displays
- [ ] Quick actions work

### Parent Dashboard
- [ ] Login successful
- [ ] Dashboard loads
- [ ] All stats display
- [ ] Children progress shows
- [ ] Achievements list visible
- [ ] Events display
- [ ] Messages show

### Navigation
- [ ] Dashboard link appears when logged in
- [ ] Dashboard link disappears when logged out
- [ ] Profile icon shows correct info
- [ ] Dropdown menu works
- [ ] Mobile menu responsive
- [ ] All links functional

### Security
- [ ] Route protection works
- [ ] Role-based redirects work
- [ ] Session persists
- [ ] Logout clears session

---

## 🚀 Quick Test Script

**For rapid testing, try this sequence:**

```bash
# Terminal 1: Start Backend
cd backend
npm start

# Terminal 2: Start Frontend
cd frontend
npm run dev

# Browser:
# 1. Go to http://localhost:3000
# 2. Click "Sign In"
# 3. Test each role:
#    - Student: student@test.com / Test@123
#    - Teacher: teacher@test.com / Test@123
#    - Parent: parent@test.com / Test@123
# 4. Verify dashboard loads for each role
# 5. Check navbar shows Dashboard link
# 6. Test logout functionality
```

---

## 🎉 Success Criteria

All tests pass if:

✅ All three dashboards load correctly  
✅ Role-specific content displays properly  
✅ Navigation bar shows Dashboard link when logged in  
✅ Profile icon shows user info correctly  
✅ Logout works and clears session  
✅ Route protection prevents unauthorized access  
✅ Responsive design works on all devices  
✅ UI looks professional and modern  

---

## 📝 Notes

- **Backend must be running** on port 5000
- **Frontend must be running** on port 3000
- **MongoDB must be connected** for authentication
- Clear browser cache if experiencing issues
- Check browser console for any errors

---

**Happy Testing! 🎉**

