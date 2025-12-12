import { ActionFooter } from '@/components/mobile-verification/ActionFooter';
import { OtpForm } from '@/components/mobile-verification/OtpForm';
import { VerificationHeader } from '@/components/mobile-verification/VerificationHeader';
import { VerificationLayout } from '@/components/mobile-verification/VerificationLayout';
import { Ionicons } from '@expo/vector-icons'; // For kebab menu
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { Suspense } from 'react';
import { View } from 'react-native';

// Create a separate component for the content that uses search params
function VerificationContent() {
    const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
    const router = useRouter();

    // Kebab menu icon for the header
    const renderRightAction = (
        <Ionicons name="ellipsis-vertical" size={24} color="#666" />
    );

    return (
        <VerificationLayout>
            <View>
                <VerificationHeader rightAction={renderRightAction} />
                <OtpForm phoneNumber={phoneNumber} />
            </View>
            <ActionFooter
                title="Log in"
                disabled={false}  // Enabled for demo
                onPress={() => router.replace('/(tabs)')}
            />
        </VerificationLayout>
    );
}

// Main screen component using Suspense
export default function VerificationCodeScreen() {
    return (
        <Suspense fallback={<View style={{ flex: 1, backgroundColor: 'white' }} />}>
            <VerificationContent />
        </Suspense>
    );
}
