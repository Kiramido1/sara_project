import axios from 'axios';
import { config } from '../config/env';
import { logger } from '../utils/logger';

interface MetaMessageResponse {
  recipient_id: string;
  message_id: string;
}

interface MetaErrorResponse {
  error: {
    message: string;
    type: string;
    code: number;
    error_subcode?: number;
    fbtrace_id: string;
  };
}

export class MetaService {
  private static readonly baseUrl = `https://graph.facebook.com/${config.META_API_VERSION}`;
  private static readonly pageAccessToken = config.FB_PAGE_ACCESS_TOKEN;

  /**
   * Send text message to Facebook Messenger
   */
  static async sendMessengerText(recipientId: string, text: string): Promise<MetaMessageResponse> {
    try {
      const url = `${this.baseUrl}/me/messages?access_token=${this.pageAccessToken}`;
      
      const payload = {
        messaging_type: 'RESPONSE',
        recipient: {
          id: recipientId
        },
        message: {
          text: text
        }
      };

      logger.info(`Sending Messenger message to ${recipientId}: ${text.substring(0, 50)}...`);

      const response = await axios.post<MetaMessageResponse>(url, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      logger.info(`Messenger message sent successfully. Message ID: ${response.data.message_id}`);
      return response.data;

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorResponse = error.response?.data as MetaErrorResponse;
        logger.error('Meta Messenger API error:', {
          status: error.response?.status,
          message: errorResponse?.error?.message,
          code: errorResponse?.error?.code,
          recipientId,
          text: text.substring(0, 50)
        });
        throw new Error(`Meta Messenger API error: ${errorResponse?.error?.message || error.message}`);
      }
      
      logger.error('Unexpected error sending Messenger message:', error);
      throw new Error(`Failed to send Messenger message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Send text message to Instagram (placeholder for future implementation)
   */
  static async sendInstagramText(recipientId: string, text: string): Promise<MetaMessageResponse> {
    try {
      // Instagram API endpoint would be different
      const url = `${this.baseUrl}/me/messages?access_token=${this.pageAccessToken}`;
      
      const payload = {
        messaging_type: 'RESPONSE',
        recipient: {
          id: recipientId
        },
        message: {
          text: text
        }
      };

      logger.info(`Sending Instagram message to ${recipientId}: ${text.substring(0, 50)}...`);

      const response = await axios.post<MetaMessageResponse>(url, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      logger.info(`Instagram message sent successfully. Message ID: ${response.data.message_id}`);
      return response.data;

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorResponse = error.response?.data as MetaErrorResponse;
        logger.error('Meta Instagram API error:', {
          status: error.response?.status,
          message: errorResponse?.error?.message,
          code: errorResponse?.error?.code,
          recipientId,
          text: text.substring(0, 50)
        });
        throw new Error(`Meta Instagram API error: ${errorResponse?.error?.message || error.message}`);
      }
      
      logger.error('Unexpected error sending Instagram message:', error);
      throw new Error(`Failed to send Instagram message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Verify webhook signature (for enhanced security)
   */
  static verifyWebhookSignature(signature: string, body: string): boolean {
    // TODO: Implement webhook signature verification
    // This would use crypto.createHmac('sha256', appSecret).update(body).digest('hex')
    // For now, return true to allow development
    return true;
  }
}



