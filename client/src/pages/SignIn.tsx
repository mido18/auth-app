import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import API from '../api/axios';
import { SignInData, AuthResponse } from '../types/auth';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

export default function SignIn() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInData>({
    resolver: yupResolver(schema),
  });

  const handleSignUpClick = () => navigate('/signup');

  const onSubmit = async (data: SignInData) => {
    try {
      const res = await API.post<AuthResponse>('/auth/signin', data);
      localStorage.setItem('token', res.data.access_token);
      navigate('/app');
    } catch {
      alert('Signin failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="auth-field">
            <label className="auth-label" htmlFor="email">Email</label>
            <input id="email" className="auth-input" {...register('email')} placeholder="you@example.com" />
            <div className="auth-error">{errors.email?.message}</div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="password">Password</label>
            <input id="password" className="auth-input" {...register('password')} type="password" placeholder="••••••••" />
            <div className="auth-error">{errors.password?.message}</div>
          </div>

          <div className="auth-actions">
            <button className="auth-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in...' : 'Sign In'}</button>
            <button className="auth-button auth-muted-action" type="button" onClick={handleSignUpClick}>Create an account</button>
          </div>
        </form>

        <div className="auth-footer">
          By continuing you agree to our Terms and Privacy Policy.
        </div>
      </div>
    </div>
  );
}