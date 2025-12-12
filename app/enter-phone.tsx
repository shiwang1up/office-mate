import { ActionFooter } from '@/components/mobile-verification/ActionFooter';
import { PhoneInputForm } from '@/components/mobile-verification/PhoneInputForm';
import { VerificationHeader } from '@/components/mobile-verification/VerificationHeader';
import { VerificationLayout } from '@/components/mobile-verification/VerificationLayout';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function EnterPhoneScreen() {
    const router = useRouter();

    return (
        <VerificationLayout>
            <View>
                <VerificationHeader />
                <PhoneInputForm />
            </View>
            <ActionFooter onPress={() => router.push('/verification-code')} />
        </VerificationLayout>
    );
}
