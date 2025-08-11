import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import API from '../api/axios';
import { SignUpData } from '../types/auth';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

const schema = yup.object({
  email: yup.string().email().required(),
  name: yup.string().min(3).required(),
  password: yup
    .string()
    .min(8)
    .matches(/[a-zA-Z]/, 'At least one letter')
    .matches(/\d/, 'At least one number')
    .matches(/[@$!%*?&]/, 'At least one special character')
    .required(),
});

export default function SignUp() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: SignUpData) => {
    try {
      await API.post('/auth/signup', data);
      navigate('/signin');
    } catch (err) {
      alert('Signup failed');
    }
  };

  const goToSignIn = () => navigate('/signin');

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">Join us in a few easy steps</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="auth-field">
            <label className="auth-label" htmlFor="email">Email</label>
            <input id="email" className="auth-input" {...register('email')} placeholder="you@example.com" />
            <div className="auth-error">{errors.email?.message}</div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="name">Name</label>
            <input id="name" className="auth-input" {...register('name')} placeholder="Jane Doe" />
            <div className="auth-error">{errors.name?.message}</div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="password">Password</label>
            <input id="password" className="auth-input" {...register('password')} type="password" placeholder="At least 8 characters" />
            <div className="auth-error">{errors.password?.message}</div>
          </div>

          <div className="auth-actions">
            <button className="auth-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create account'}</button>
            <button className="auth-button auth-muted-action" type="button" onClick={goToSignIn}>Already have an account? Sign in</button>
          </div>
        </form>

        <div className="auth-footer">
          We care about your data in our Privacy Policy.
        </div>
      </div>
    </div>
  );
}