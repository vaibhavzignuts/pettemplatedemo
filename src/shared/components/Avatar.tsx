import React, { memo, useState } from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../theme';

// ─── Avatar ───────────────────────────────────────────────────────────────────

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  emoji?: string;
}

export const Avatar = memo(({ uri, name, size = 48, emoji }: AvatarProps) => {
  const [hasError, setHasError] = useState(false);

  const initials = name
    ? name
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  const showImage = uri && !hasError;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: showImage ? Colors.gray100 : Colors.primaryLight,
        },
      ]}>
      {showImage ? (
        <Image
          source={{ uri }}
          style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
          onError={() => setHasError(true)}
        />
      ) : emoji ? (
        <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
      ) : (
        <Text
          style={[
            styles.initials,
            { fontSize: size * 0.35, color: Colors.primary },
          ]}>
          {initials}
        </Text>
      )}
    </View>
  );
});

Avatar.displayName = 'Avatar';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
  initials: {
    ...Typography.labelMD,
    fontWeight: '700',
  },
});
