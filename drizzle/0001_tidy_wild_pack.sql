CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`program` varchar(255) NOT NULL,
	`tool` varchar(100) NOT NULL,
	`studyType` enum('foundation','training') NOT NULL,
	`quote` text NOT NULL,
	`achievement` text NOT NULL,
	`approved` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
