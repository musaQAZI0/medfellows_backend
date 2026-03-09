//
//  NotificationService.m
//  NotificationServiceExtension
//
//  Created by Vishal Patel on 29/03/24.
//

#import "NotificationService.h"

@interface NotificationService ()

@property (nonatomic, strong) void (^contentHandler)(UNNotificationContent *contentToDeliver);
@property (nonatomic, strong) UNMutableNotificationContent *bestAttemptContent;

@end

@implementation NotificationService

- (void)didReceiveNotificationRequest:(UNNotificationRequest *)request withContentHandler:(void (^)(UNNotificationContent * _Nonnull))contentHandler {
    self.contentHandler = contentHandler;
    self.bestAttemptContent = [request.content mutableCopy];
    
    // Modify the notification content here...
    self.bestAttemptContent.title = [NSString stringWithFormat:@"%@", self.bestAttemptContent.title];
    NSUserDefaults *defaults = [[NSUserDefaults alloc] initWithSuiteName:@"group.com.medfellow.app"];
    NSInteger count = [[defaults valueForKey:@"count"] integerValue];
  
  if (self.bestAttemptContent) {
    self.bestAttemptContent.title = [NSString stringWithFormat:@"%@ ", self.bestAttemptContent.title];
    self.bestAttemptContent.body = [NSString stringWithFormat:@"%@ ", self.bestAttemptContent.body];
    self.bestAttemptContent.badge = @(count);
    
    NSLog(@"Notification Count : ");
//    NSLog(count);
    
    count = count + 1;
    [defaults setInteger:count forKey:@"count"];
    
    contentHandler(self.bestAttemptContent);
  }
}

- (void)serviceExtensionTimeWillExpire {
    // Called just before the extension will be terminated by the system.
    // Use this as an opportunity to deliver your "best attempt" at modified content, otherwise the original push payload will be used.
  if (self.contentHandler && self.bestAttemptContent) {
    self.contentHandler(self.bestAttemptContent);
  }
}

@end
