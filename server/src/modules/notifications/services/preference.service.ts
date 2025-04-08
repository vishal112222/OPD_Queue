import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { NotificationPreferenceDAO } from '../daos/notification-preference.dao';
import { BaseService } from '../../core/services/base.service';
import { LoggerService } from '../../core/logger/services/logger.service';
import { NotificationType } from '../schemas/notification.schema';
import { NotificationChannel } from '../schemas/notification-delivery.schema';
import { NotificationFrequency } from '../schemas/notification-preference.schema';
import { Transactional } from '../../core/services/decorators/transactional.decorator';
import { getNotificationEventMetadata } from '../../core/domain-events/registry/domain-event-registry';

@Injectable()
export class PreferenceService extends BaseService {
  private logger = LoggerService.getLogger('PreferenceService');
  
  constructor(
    @InjectConnection() connection: Connection,
    private readonly preferenceDAO: NotificationPreferenceDAO
  ) {
    super(connection);
  }
  
  /**
   * Get user preference for a specific notification type
   */
  async getUserPreferenceForType(
    userId: string,
    type: NotificationType,
    tenantId: string
  ): Promise<any> {
    // Try to find existing preference
    let preference = await this.preferenceDAO.findOne({
      userId,
      notificationType: type,
      tenantId
    });
    
    if (!preference) {
      // Create default preference
      preference = await this.createDefaultPreference(userId, type, tenantId);
    }
    
    return preference;
  }
  
  /**
   * Get all user preferences
   */
  async getUserPreferences(
    userId: string,
    tenantId: string
  ): Promise<any[]> {
    return this.preferenceDAO.find({
      userId,
      tenantId
    });
  }
  
  /**
   * Update user preference
   */
  @Transactional()
  async updateUserPreference(
    userId: string,
    preference: {
      notificationType: NotificationType;
      channels: NotificationChannel[];
      frequency: NotificationFrequency;
      enabled: boolean;
      highPriorityOverride?: boolean;
      quietHoursEnabled?: boolean;
      quietHoursStart?: string;
      quietHoursEnd?: string;
      timezone?: string;
    },
    tenantId: string
  ): Promise<any> {
    // Try to find existing preference
    const existingPreference = await this.preferenceDAO.findOne({
      userId,
      notificationType: preference.notificationType,
      tenantId
    });
    
    if (existingPreference) {
      // Update existing preference
      return this.preferenceDAO.update(existingPreference.id, {
        channels: preference.channels,
        frequency: preference.frequency,
        enabled: preference.enabled,
        highPriorityOverride: preference.highPriorityOverride,
        quietHoursEnabled: preference.quietHoursEnabled,
        quietHoursStart: preference.quietHoursStart,
        quietHoursEnd: preference.quietHoursEnd,
        timezone: preference.timezone
      });
    } else {
      // Create new preference
      return this.preferenceDAO.create({
        userId,
        tenantId,
        notificationType: preference.notificationType,
        channels: preference.channels,
        frequency: preference.frequency,
        enabled: preference.enabled,
        highPriorityOverride: preference.highPriorityOverride || true,
        quietHoursEnabled: preference.quietHoursEnabled || false,
        quietHoursStart: preference.quietHoursStart,
        quietHoursEnd: preference.quietHoursEnd,
        timezone: preference.timezone || 'UTC'
      });
    }
  }
  
  /**
   * Bulk update user preferences
   */
  @Transactional()
  async bulkUpdatePreferences(
    userId: string,
    preferences: Array<{
      notificationType: NotificationType;
      channels: NotificationChannel[];
      frequency: NotificationFrequency;
      enabled: boolean;
      highPriorityOverride?: boolean;
    }>,
    tenantId: string
  ): Promise<boolean> {
    for (const preference of preferences) {
      await this.updateUserPreference(userId, preference, tenantId);
    }
    
    return true;
  }
  
  /**
   * Create default preference for a notification type
   */
  private async createDefaultPreference(
    userId: string,
    type: NotificationType,
    tenantId: string
  ): Promise<any> {
    // Get default from domain event registry if available
    const eventMetadata = getNotificationEventMetadata()
      .find(e => e.eventType === this.mapNotificationTypeToEventType(type));
    
    return this.preferenceDAO.create({
      userId,
      tenantId,
      notificationType: type,
      channels: eventMetadata?.defaultChannels || [NotificationChannel.EMAIL, NotificationChannel.IN_APP],
      frequency: NotificationFrequency.IMMEDIATE,
      enabled: eventMetadata?.enabledByDefault !== false,
      highPriorityOverride: true,
      quietHoursEnabled: false,
      timezone: 'UTC'
    });
  }
  
  /**
   * Map notification type to domain event type
   */
  private mapNotificationTypeToEventType(type: NotificationType): string {
    const mapping: Record<NotificationType, string> = {
      [NotificationType.DOCUMENT_UPLOADED]: 'DocumentUploaded',
      [NotificationType.AUDIT_MILESTONE]: 'AuditMilestone',
      [NotificationType.FINDING_CREATED]: 'FindingCreated',
      [NotificationType.TASK_ASSIGNED]: 'TaskAssigned',
      [NotificationType.TASK_COMPLETED]: 'TaskCompleted',
      [NotificationType.COMMENT_ADDED]: 'CommentAdded',
      [NotificationType.SYSTEM_ANNOUNCEMENT]: 'SystemAnnouncement'
    };
    
    return mapping[type] || '';
  }
  
  /**
   * Get notification type categories
   */
  getNotificationTypeCategories(types: NotificationType[]): Record<NotificationType, string> {
    const categories: Record<NotificationType, string> = {
      [NotificationType.DOCUMENT_UPLOADED]: 'DOCUMENT',
      [NotificationType.AUDIT_MILESTONE]: 'AUDIT',
      [NotificationType.FINDING_CREATED]: 'FINDING',
      [NotificationType.TASK_ASSIGNED]: 'TASK',
      [NotificationType.TASK_COMPLETED]: 'TASK',
      [NotificationType.COMMENT_ADDED]: 'COMMENT',
      [NotificationType.SYSTEM_ANNOUNCEMENT]: 'SYSTEM'
    };
    
    return types.reduce((result, type) => {
      result[type] = categories[type] || 'GENERAL';
      return result;
    }, {} as Record<NotificationType, string>);
  }
}