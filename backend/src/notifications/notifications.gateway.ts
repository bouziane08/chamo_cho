// src/notifications/notifications.gateway.ts
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

@WebSocketGateway({ cors: true })
export class NotificationsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private notificationsService: NotificationsService) {}

  // استقبال رسالة لإنشاء إشعار
  @SubscribeMessage('createNotification')
  async handleCreateNotification(@MessageBody() dto: CreateNotificationDto) {
    const notification = await this.notificationsService.create(dto);

    // إرسال الإشعار مباشرة لكل المستخدمين أو للمستهدف
    if (dto.userId) {
      this.server.to(dto.userId).emit('notification', notification);
    } else {
      this.server.emit('notification', notification); // إشعار عام
    }

    return notification;
  }

  // عند اتصال مستخدم، نربطه بغرفة تحمل userId
  handleConnection(client: Socket) {
    const { userId } = client.handshake.query;
    if (userId) {
      void client.join(userId as string);
    }
  }

  handleDisconnect(client: Socket) {
    const { userId } = client.handshake.query;
    if (userId) {
      void client.leave(userId as string);
    }
  }
}
