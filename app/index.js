import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Page() {
  return (
    <View>
      <Text className='text-slate-100 bg-slate-500 p-2 rounded-lg m-4'>Hello from the home screen!</Text>
      <Link href="/about">Go to About</Link>
    </View>
  );
}
