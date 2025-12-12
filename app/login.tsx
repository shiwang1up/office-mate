import { LoginActions } from '@/components/login/LoginActions';
import { LoginHeader } from '@/components/login/LoginHeader';
import { LoginIllustration } from '@/components/login/LoginIllustration';
import { LoginLayout } from '@/components/login/LoginLayout';
import React from 'react';

export default function LoginScreen() {
    return (
        <LoginLayout>
            <LoginHeader />
            <LoginIllustration />
            <LoginActions />
        </LoginLayout>
    );
}
