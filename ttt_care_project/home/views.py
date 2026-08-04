import random
from django.conf import settings
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.core.mail import send_mail
from django.shortcuts import render, redirect
from .models import UserProfile

def home_view(request):
    return render(request, 'index.html')

def register_view(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        
        if User.objects.filter(email=email).exists():
            return render(request, 'register.html', {'error': 'This email is already registered.'})
        
        otp = random.randint(1000, 9999)
        
        request.session['reg_email'] = email
        request.session['reg_otp'] = otp
        
        subject = 'TTT CARE - Email Verification OTP'
        message = f'Your verification OTP code for TTT CARE is: {otp}'
        email_from = settings.EMAIL_HOST_USER
        recipient_list = [email]
        
        try:
            send_mail(subject, message, email_from, recipient_list)
        except Exception as e:
            return render(request, 'register.html', {'error': 'Failed to send email. Check SMTP settings.'})
        
        return redirect('verify_otp')
        
    return render(request, 'register.html')

def verify_otp_view(request):
    if request.method == 'POST':
        user_otp = request.POST.get('otp')
        saved_otp = request.session.get('reg_otp')
        
        if str(user_otp) == str(saved_otp):
            return redirect('set_password')
        else:
            return render(request, 'verify_otp.html', {'error': 'Invalid OTP. Please try again.'})
            
    return render(request, 'verify_otp.html')

def set_password_view(request):
    email = request.session.get('reg_email')
    if not email:
        return redirect('register')
        
    if request.method == 'POST':
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            return render(request, 'set_password.html', {'error': 'Passwords do not match.'})
            
        username = email.split('@')[0]
        base_username = username
        counter = 1
        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1
            
        user = User.objects.create_user(username=username, email=email, password=password)
        user.save()
        
        del request.session['reg_email']
        del request.session['reg_otp']
        
        login(request, user)
        return redirect('home')
        
    return render(request, 'set_password.html')

def login_view(request):
    if request.method == 'POST':
        username_or_email = request.POST.get('username')
        password = request.POST.get('password')
        
        user_obj = None
        if '@' in username_or_email:
            try:
                user_obj = User.objects.get(email=username_or_email)
                username_or_email = user_obj.username
            except User.DoesNotExist:
                pass
                
        user = authenticate(request, username=username_or_email, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('home')
        else:
            return render(request, 'login.html', {'error': 'Invalid username/email or password.'})
            
    return render(request, 'login.html')

def forgot_password_view(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        
        if not User.objects.filter(email=email).exists():
            return render(request, 'forgot_password.html', {'error': 'This email is not registered.'})
            
        otp = random.randint(1000, 9999)
        request.session['reset_email'] = email
        request.session['reset_otp'] = otp
        
        subject = 'TTT CARE - Password Reset OTP'
        message = f'Your password reset OTP code is: {otp}'
        email_from = settings.EMAIL_HOST_USER
        
        try:
            send_mail(subject, message, email_from, [email])
        except Exception as e:
            return render(request, 'forgot_password.html', {'error': 'Failed to send email.'})
            
        return redirect('verify_reset_otp')
        
    return render(request, 'forgot_password.html')

def verify_reset_otp_view(request):
    if request.method == 'POST':
        user_otp = request.POST.get('otp')
        saved_otp = request.session.get('reset_otp')
        
        if str(user_otp) == str(saved_otp):
            return redirect('reset_new_password')
        else:
            return render(request, 'verify_reset_otp.html', {'error': 'Invalid OTP.'})
            
    return render(request, 'verify_reset_otp.html')

def reset_new_password_view(request):
    email = request.session.get('reset_email')
    if not email:
        return redirect('forgot_password')
        
    if request.method == 'POST':
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            return render(request, 'reset_new_password.html', {'error': 'Passwords do not match.'})
            
        try:
            user = User.objects.get(email=email)
            user.set_password(password)
            user.save()
            
            del request.session['reset_email']
            del request.session['reset_otp']
            
            return redirect('login')
        except User.DoesNotExist:
            return render(request, 'reset_new_password.html', {'error': 'User not found.'})
            
    return render(request, 'reset_new_password.html')

@login_required
def edit_profile_view(request):
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if request.method == 'POST':
        new_username = request.POST.get('username')
        profile_picture = request.FILES.get('profile_picture')
        
        # ইউজারের নাম আপডেট করা
        if new_username:
            request.user.username = new_username
            request.user.save()
            
        # ইউজারের প্রোফাইল ছবি আপডেট করা
        if profile_picture:
            profile.profile_picture = profile_picture
            profile.save()
            
        # সেভ হওয়ার পর হোমে বা প্রফাইলে ফিরে যাওয়ার জন্য
        return redirect('home')  # অথবা 'edit_profile' এর বদলে যেখানে পাঠাতে চান
        
    return render(request, 'edit_profile.html')