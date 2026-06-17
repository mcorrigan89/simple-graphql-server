CREATE TABLE `friends` (
	`userId` text NOT NULL,
	`friendId` text NOT NULL,
	PRIMARY KEY(`userId`, `friendId`),
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`friendId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
