import { createLogger } from '../utils/logger';
import { scheduleTokenRefresh } from '../modules/auth/tokenRefreshService';

const logger = createLogger('cron-service');

export interface CronJob {
  id: string;
  name: string;
  schedule: string;
  isActive: boolean;
  lastRun?: Date;
  nextRun?: Date;
  description: string;
}

export class CronService {
  private jobs: Map<string, NodeJS.Timeout> = new Map();
  private jobConfigs: Map<string, CronJob> = new Map();

  constructor() {
    this.initializeDefaultJobs();
  }

  /**
   * Initialize default cron jobs
   */
  private initializeDefaultJobs(): void {
    // Daily token refresh check (runs at 2 AM)
    this.addJob({
      id: 'token-refresh-daily',
      name: 'Daily Token Refresh',
      schedule: '0 2 * * *', // Every day at 2:00 AM
      isActive: true,
      description: 'Check and refresh expired social media tokens daily',
    });

    // Weekly token refresh check (runs every Sunday at 3 AM)
    this.addJob({
      id: 'token-refresh-weekly',
      name: 'Weekly Token Refresh',
      schedule: '0 3 * * 0', // Every Sunday at 3:00 AM
      isActive: true,
      description: 'Comprehensive token refresh check weekly',
    });

    // Hourly health check (runs every hour)
    this.addJob({
      id: 'health-check-hourly',
      name: 'Hourly Health Check',
      schedule: '0 * * * *', // Every hour
      isActive: true,
      description: 'Check system health and token status hourly',
    });
  }

  /**
   * Add a new cron job
   */
  public addJob(job: CronJob): void {
    try {
      logger.info(`Adding cron job: ${job.name} (${job.id})`);

      if (this.jobs.has(job.id)) {
        logger.warn(`Job ${job.id} already exists, removing old one`);
        this.removeJob(job.id);
      }

      this.jobConfigs.set(job.id, job);

      if (job.isActive) {
        this.scheduleJob(job);
      }

      logger.info(`Cron job ${job.name} added successfully`);
    } catch (error: any) {
      logger.error(`Failed to add cron job ${job.name}:`, error);
    }
  }

  /**
   * Schedule a job based on cron expression
   */
  private scheduleJob(job: CronJob): void {
    try {
      const cronParts = this.parseCronExpression(job.schedule);
      const interval = this.calculateInterval(cronParts);

      const timeout = setInterval(async () => {
        try {
          logger.info(`Executing cron job: ${job.name}`);
          
          // Update last run time
          job.lastRun = new Date();
          job.nextRun = new Date(Date.now() + interval);
          this.jobConfigs.set(job.id, job);

          // Execute the job
          await this.executeJob(job);

          logger.info(`Cron job ${job.name} completed successfully`);
        } catch (error: any) {
          logger.error(`Cron job ${job.name} failed:`, error);
        }
      }, interval);

      this.jobs.set(job.id, timeout);

      // Calculate next run time
      job.nextRun = new Date(Date.now() + interval);
      this.jobConfigs.set(job.id, job);

      logger.info(`Job ${job.name} scheduled for next run at ${job.nextRun}`);
    } catch (error: any) {
      logger.error(`Failed to schedule job ${job.name}:`, error);
    }
  }

  /**
   * Execute a specific job
   */
  private async executeJob(job: CronJob): Promise<void> {
    switch (job.id) {
      case 'token-refresh-daily':
        await this.executeTokenRefreshDaily();
        break;
      case 'token-refresh-weekly':
        await this.executeTokenRefreshWeekly();
        break;
      case 'health-check-hourly':
        await this.executeHealthCheck();
        break;
      default:
        logger.warn(`Unknown job type: ${job.id}`);
    }
  }

  /**
   * Execute daily token refresh
   */
  private async executeTokenRefreshDaily(): Promise<void> {
    try {
      logger.info('Executing daily token refresh');
      await scheduleTokenRefresh();
      logger.info('Daily token refresh completed');
    } catch (error: any) {
      logger.error('Daily token refresh failed:', error);
    }
  }

  /**
   * Execute weekly token refresh
   */
  private async executeTokenRefreshWeekly(): Promise<void> {
    try {
      logger.info('Executing weekly token refresh');
      await scheduleTokenRefresh();
      logger.info('Weekly token refresh completed');
    } catch (error: any) {
      logger.error('Weekly token refresh failed:', error);
    }
  }

  /**
   * Execute health check
   */
  private async executeHealthCheck(): Promise<void> {
    try {
      logger.info('Executing hourly health check');
      
      // Add your health check logic here
      // For example: check database connection, API endpoints, etc.
      
      logger.info('Hourly health check completed');
    } catch (error: any) {
      logger.error('Hourly health check failed:', error);
    }
  }

  /**
   * Remove a cron job
   */
  public removeJob(jobId: string): boolean {
    try {
      const timeout = this.jobs.get(jobId);
      if (timeout) {
        clearInterval(timeout);
        this.jobs.delete(jobId);
        this.jobConfigs.delete(jobId);
        logger.info(`Cron job ${jobId} removed successfully`);
        return true;
      }
      return false;
    } catch (error: any) {
      logger.error(`Failed to remove cron job ${jobId}:`, error);
      return false;
    }
  }

  /**
   * Start a job
   */
  public startJob(jobId: string): boolean {
    try {
      const job = this.jobConfigs.get(jobId);
      if (!job) {
        logger.warn(`Job ${jobId} not found`);
        return false;
      }

      if (job.isActive) {
        logger.info(`Job ${jobId} is already active`);
        return true;
      }

      job.isActive = true;
      this.jobConfigs.set(jobId, job);
      this.scheduleJob(job);

      logger.info(`Job ${jobId} started successfully`);
      return true;
    } catch (error: any) {
      logger.error(`Failed to start job ${jobId}:`, error);
      return false;
    }
  }

  /**
   * Stop a job
   */
  public stopJob(jobId: string): boolean {
    try {
      const timeout = this.jobs.get(jobId);
      if (timeout) {
        clearInterval(timeout);
        this.jobs.delete(jobId);
        
        const job = this.jobConfigs.get(jobId);
        if (job) {
          job.isActive = false;
          this.jobConfigs.set(jobId, job);
        }

        logger.info(`Job ${jobId} stopped successfully`);
        return true;
      }
      return false;
    } catch (error: any) {
      logger.error(`Failed to stop job ${jobId}:`, error);
      return false;
    }
  }

  /**
   * Get all jobs
   */
  public getJobs(): CronJob[] {
    return Array.from(this.jobConfigs.values());
  }

  /**
   * Get job by ID
   */
  public getJob(jobId: string): CronJob | undefined {
    return this.jobConfigs.get(jobId);
  }

  /**
   * Parse cron expression (simplified version)
   */
  private parseCronExpression(cron: string): number[] {
    const parts = cron.split(' ');
    if (parts.length !== 5) {
      throw new Error(`Invalid cron expression: ${cron}`);
    }

    // For simplicity, we'll use a basic parser
    // In production, you might want to use a library like 'node-cron'
    return parts.map(part => {
      if (part === '*') return -1;
      return parseInt(part, 10);
    });
  }

  /**
   * Calculate interval in milliseconds (simplified)
   */
  private calculateInterval(cronParts: number[]): number {
    // This is a simplified calculation
    // In production, use a proper cron parser
    
    const [minute, hour, day, month, dayOfWeek] = cronParts;
    
    // For now, return 1 hour as default
    // You can implement proper cron parsing here
    return 60 * 60 * 1000; // 1 hour
  }

  /**
   * Start all active jobs
   */
  public startAllJobs(): void {
    logger.info('Starting all active cron jobs');
    
    for (const job of this.jobConfigs.values()) {
      if (job.isActive) {
        this.startJob(job.id);
      }
    }
  }

  /**
   * Stop all jobs
   */
  public stopAllJobs(): void {
    logger.info('Stopping all cron jobs');
    
    for (const jobId of this.jobs.keys()) {
      this.stopJob(jobId);
    }
  }

  /**
   * Get service status
   */
  public getStatus(): {
    isRunning: boolean;
    totalJobs: number;
    activeJobs: number;
    jobs: CronJob[];
  } {
    const jobs = Array.from(this.jobConfigs.values());
    const activeJobs = jobs.filter(job => job.isActive).length;

    return {
      isRunning: this.jobs.size > 0,
      totalJobs: jobs.length,
      activeJobs,
      jobs,
    };
  }
}

// Export singleton instance
export const cronService = new CronService();

