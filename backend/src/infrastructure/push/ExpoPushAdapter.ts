import { Expo, ExpoPushMessage } from 'expo-server-sdk';

export class ExpoPushAdapter {

  private expo: Expo;

  constructor(accessToken?: string) {
    this.expo = new Expo({ accessToken });
  }

  async sendBatch(messages: ExpoPushMessage[]) {

    const chunks = this.expo.chunkPushNotifications(messages);

    const results = [];

    for (const chunk of chunks) {

      const tickets =
        await this.expo.sendPushNotificationsAsync(chunk);

      results.push(...tickets);
    }

    return results;
  }

}

