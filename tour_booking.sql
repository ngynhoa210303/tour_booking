-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: tour_booking
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('034c5b44-2e58-4ad5-a6b9-d213939bb8ef','12c0f5bf7957d5032bb1f21d7c828145582bcc7d8a5dddeb17f3e9037ae9d88d','2026-09-04 17:12:12.250','20260402105411_add_supplier_transport_accommodation_meal',NULL,NULL,'2026-09-04 17:12:11.417',1),('2d58f8fa-4076-4750-9440-f60c762c15e9','3a02fee186ebf6b23d21e58260c6196bcd331dc362ecd0d408a06e402b51076c','2026-09-04 17:12:12.712','20260406160000_booking_promo_single_room',NULL,NULL,'2026-09-04 17:12:12.454',1),('39705bf4-423c-474d-8ceb-d450ae828617','5d237af8dcaac2bffb9189e4359557e9f38d0713de0012663f6e0ebe35066f34','2026-09-04 17:12:12.353','20260403162758_tour_name_text',NULL,NULL,'2026-09-04 17:12:12.253',1),('41a4e033-4e7e-4b4c-9a42-cd92203ebffb','18847ead210073d2c590e34005638b72616e241677acabd9b86444e610679eb5','2026-09-04 17:12:10.893','20260327200000_drop_auth_otp',NULL,NULL,'2026-09-04 17:12:10.872',1),('437cf33c-c7fe-49e2-98de-038edd0dfc0e','d6ccad0334dff60ab00382b9e1f4c97e4b83ad69175ee4dbdc085c0092b3d0d6','2026-09-04 17:12:09.330','20260316023928_update_user',NULL,NULL,'2026-09-04 17:12:08.914',1),('44cf1c3b-1f4d-453d-a8d0-f233438099d6','f8b177d9c520b96e40022ccac6fbe3c4809a3c99213d0ba966acef0d8bd51ff0','2026-09-04 17:12:11.106','20260327223000_booking_guest_user_nullable',NULL,NULL,'2026-09-04 17:12:11.080',1),('4c175912-8078-4550-b741-fb585c875a1b','e6b1e13b0b70cc26fad09804c2830fd458cf13d977c149e1a293cb656aca53c0','2026-09-04 17:12:12.450','20260406140000_tour_is_featured',NULL,NULL,'2026-09-04 17:12:12.356',1),('5d936cb8-be8f-486a-b10d-d11de4622fd8','c584e86dd64f13ea8b1e1ad17aee49ba3f4c07828c2d86e70f6cee88a67369b2','2026-09-04 17:12:13.029','20260417120000_email_verification_phone_unique',NULL,NULL,'2026-09-04 17:12:12.887',1),('6c7c5669-84ec-497b-a309-223df7a0b7fc','3185b60e306bf3a51f5f6001efb641825d0d73245049dab3b01238f94b620df8','2026-09-04 17:12:10.697','20260323120000_drop_tour_category',NULL,NULL,'2026-09-04 17:12:10.568',1),('736d7b43-075f-493c-88ab-8338bf885b62','ed4e17793858662628b3e34a8656d0446503175a3b92a3da277636980433f8f1','2026-09-04 17:12:08.911','20260310171010_init',NULL,NULL,'2026-09-04 17:12:06.058',1),('7a37ecd2-1270-4772-887b-eee79a4baa8c','828817a415df8fa287fa434008930ea0f87f710829e5620f5f1ddf6322928bdd','2026-09-04 17:12:13.249','20260420241000_notification_content_text',NULL,NULL,'2026-09-04 17:12:13.173',1),('99d7e6a0-bf83-43db-b4ab-641ccd1a7cd1','aa323019d161654ae016c47b448d764e883a9653e080997358d76789a31939ed','2026-09-04 17:12:11.076','20260327221000_booking_guest_nullable_user',NULL,NULL,'2026-09-04 17:12:10.984',1),('9d9d9255-afd3-424a-9c21-8ecea5aefbdc','9ee56637a092f1480c8e0d22762cc53a33be6da4bcef724c5ff60abb515d9ea4','2026-09-04 17:12:10.869','20260327190000_auth_otp_flow',NULL,NULL,'2026-09-04 17:12:10.821',1),('9e5d3ec8-8ac5-4a33-9f15-fb07fb8c81ec','9ed6b13a4617b8383a4ccc40fc925a399e2c996b4e393e17be3496bb59691f58','2026-09-04 17:12:10.981','20260327213000_booking_pending_ttl',NULL,NULL,'2026-09-04 17:12:10.896',1),('a0973d30-5d5e-430b-9106-514427a68155','fd2158d5a44bb11aff8e5e6a3a6c88f6317b6f8542c0a988ab4638efb0e69a68','2026-09-04 17:12:13.082','20260419120000_tour_tag_description',NULL,NULL,'2026-09-04 17:12:13.032',1),('a238e7a5-dadd-4a95-8e49-d6e9bcfee799','d3d5e2fb99d49d194ff6dc960c97b0f4cff063d60ae8c22f28375258e5e20bbf','2026-09-04 17:12:10.818','20260323180000_booking_contact_and_passenger_category',NULL,NULL,'2026-09-04 17:12:10.702',1),('ad12c570-336f-486d-b33b-f8b271260014','bee9f2134f841bf9b72157b3a37f255b787f455a4fb9c924b8e6457d902d5a45','2026-09-04 17:12:13.378','20260505120000_booking_cancellation_request',NULL,NULL,'2026-09-04 17:12:13.252',1),('ae90ab1d-daaf-48b8-bd59-d33d6f93a6a6','0f31983af8bc13f0a8033b43bfe563a4c064b5dec9a721c132cc6f876262af2d','2026-09-04 17:12:11.413','20260331164500_chat_session_guest_session_key',NULL,NULL,'2026-09-04 17:12:11.332',1),('ba002adf-8345-41c6-878a-bfea0e3bd896','c1ff3aec65c1e1eb8e3226f8528705c8fff5cf5f38c3c0fbb2f1e3061d88c61b','2026-09-04 17:12:09.414','20260316024626_add_phone_user',NULL,NULL,'2026-09-04 17:12:09.333',1),('c290cdc4-6f5f-4fd5-ad23-f49918572a4b','14e6968a081ef0345198e305b368d8cc4ee02043034fcbb4cf4cd341fa484d00','2026-09-04 17:12:13.170','20260420240000_user_date_of_birth_avatar',NULL,NULL,'2026-09-04 17:12:13.085',1),('c2abd56c-cf9b-43fd-8036-8a7433e4043b','2cf277ae8548fa0c6e5221c1e52c8f0e0b8fb1ff339afcc190415dca363e0924','2026-09-04 17:12:10.566','20260322180000_tour_search_filters',NULL,NULL,'2026-09-04 17:12:09.968',1),('e47dce7c-de80-4c04-b8c8-f73dc6e1fef4','be4fdd3dc73834b2e374a43590ff3723edd8785fa49c17ec091009788d490367','2026-09-04 17:12:11.329','20260330120000_tour_description_itinerary_text',NULL,NULL,'2026-09-04 17:12:11.109',1),('e9b63861-e52e-4745-998b-a12027495bac','8a53d0217d47a66fe7e2c3dbdae86f62bb81b695ac8d4c2b89070c510723f406','2026-09-04 17:12:09.965','20260320162740_refactor_schema',NULL,NULL,'2026-09-04 17:12:09.417',1),('fd2711eb-749a-4b6c-bd61-c81fb06bdde6','34627efd0d263bc2f5a89c6867b09e07517be9b3bd118017b64d38a2dfd122db','2026-09-04 17:12:12.884','20260407150000_oauth_and_has_password',NULL,NULL,'2026-09-04 17:12:12.714',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `blacklistedaccesstoken`
--

DROP TABLE IF EXISTS `blacklistedaccesstoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `blacklistedaccesstoken` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `jti` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiredDateTimeUtc` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `BlacklistedAccessToken_userId_idx` (`userId`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `blacklistedaccesstoken`
--

LOCK TABLES `blacklistedaccesstoken` WRITE;
/*!40000 ALTER TABLE `blacklistedaccesstoken` DISABLE KEYS */;
INSERT INTO `blacklistedaccesstoken` VALUES (1,2,'e8b366a6-c664-4813-9cc3-4679c76d00fb','2026-12-09 14:20:49.449');
/*!40000 ALTER TABLE `blacklistedaccesstoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `booking`
--

DROP TABLE IF EXISTS `booking`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int DEFAULT NULL,
  `tourScheduleId` int NOT NULL,
  `numberOfPeople` int NOT NULL,
  `bookingDateUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `totalAmount` decimal(65,30) DEFAULT NULL,
  `status` enum('PENDING','CONFIRMED','CANCELLED','COMPLETED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `contactFullName` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contactEmail` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contactPhone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contactAddress` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `expiredAtUtc` datetime(3) DEFAULT NULL,
  `discountCode` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `discountAmount` decimal(12,2) DEFAULT NULL,
  `singleRoomCount` int NOT NULL DEFAULT '0',
  `singleRoomSupplementAmount` decimal(12,2) DEFAULT NULL,
  `cancellationRequestState` enum('NONE','PENDING','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'NONE',
  `cancellationRequestedAtUtc` datetime(3) DEFAULT NULL,
  `cancellationRejectedAtUtc` datetime(3) DEFAULT NULL,
  `cancellationApprovedAtUtc` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Booking_userId_idx` (`userId`),
  KEY `Booking_tourScheduleId_fkey` (`tourScheduleId`),
  KEY `Booking_status_expiredAtUtc_idx` (`status`,`expiredAtUtc`),
  KEY `Booking_cancellationRequestState_idx` (`cancellationRequestState`),
  CONSTRAINT `Booking_tourScheduleId_fkey` FOREIGN KEY (`tourScheduleId`) REFERENCES `tourschedule` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Booking_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking`
--

LOCK TABLES `booking` WRITE;
/*!40000 ALTER TABLE `booking` DISABLE KEYS */;
INSERT INTO `booking` VALUES (1,NULL,45,1,'2026-10-12 17:59:31.362',7390000.000000000000000000000000000000,'CONFIRMED','hiếu','hoangxuanhieu0301@gmail.com','0977011334','Hà Tĩnh',NULL,'2026-10-12 18:29:31.280',NULL,0.00,0,NULL,'NONE',NULL,NULL,NULL);
/*!40000 ALTER TABLE `booking` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookingpassenger`
--

DROP TABLE IF EXISTS `bookingpassenger`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookingpassenger` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookingId` int NOT NULL,
  `fullName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dateOfBirth` datetime(3) DEFAULT NULL,
  `gender` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `passportNumber` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ageCategory` enum('ADULT','CHILD','INFANT') COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  KEY `BookingPassenger_bookingId_fkey` (`bookingId`),
  CONSTRAINT `BookingPassenger_bookingId_fkey` FOREIGN KEY (`bookingId`) REFERENCES `booking` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookingpassenger`
--

LOCK TABLES `bookingpassenger` WRITE;
/*!40000 ALTER TABLE `bookingpassenger` DISABLE KEYS */;
INSERT INTO `bookingpassenger` VALUES (1,1,'Hiếu','2003-01-03 00:00:00.000','Nam',NULL,'ADULT');
/*!40000 ALTER TABLE `bookingpassenger` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookingstatushistory`
--

DROP TABLE IF EXISTS `bookingstatushistory`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookingstatushistory` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookingId` int NOT NULL,
  `oldStatus` enum('PENDING','CONFIRMED','CANCELLED','COMPLETED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `newStatus` enum('PENDING','CONFIRMED','CANCELLED','COMPLETED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `changedAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `BookingStatusHistory_bookingId_fkey` (`bookingId`),
  CONSTRAINT `BookingStatusHistory_bookingId_fkey` FOREIGN KEY (`bookingId`) REFERENCES `booking` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookingstatushistory`
--

LOCK TABLES `bookingstatushistory` WRITE;
/*!40000 ALTER TABLE `bookingstatushistory` DISABLE KEYS */;
INSERT INTO `bookingstatushistory` VALUES (1,1,NULL,'PENDING','2026-10-12 17:59:31.383'),(2,1,'PENDING','CONFIRMED','2026-10-12 18:00:07.087');
/*!40000 ALTER TABLE `bookingstatushistory` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chatmessage`
--

DROP TABLE IF EXISTS `chatmessage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chatmessage` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sessionId` int NOT NULL,
  `role` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `ChatMessage_sessionId_fkey` (`sessionId`),
  CONSTRAINT `ChatMessage_sessionId_fkey` FOREIGN KEY (`sessionId`) REFERENCES `chatsession` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chatmessage`
--

LOCK TABLES `chatmessage` WRITE;
/*!40000 ALTER TABLE `chatmessage` DISABLE KEYS */;
INSERT INTO `chatmessage` VALUES (1,1,'user','Muốn đi Sa','2026-12-05 09:33:57.608'),(2,1,'assistant','Mình hiểu bạn đang tìm tour điểm đến sa. Mình tìm thấy 1 tour phù hợp nhất bên dưới. Đi mấy ngày? Ngân sách khoảng bao nhiêu/người?','2026-12-05 09:33:57.736'),(3,2,'user','Tour bản','2026-12-05 09:33:57.791'),(4,2,'assistant','Mình đang tìm tour phù hợp cho bạn. Mình tìm thấy 1 tour phù hợp nhất bên dưới. Đi mấy ngày? Ngân sách khoảng bao nhiêu/người?','2026-12-05 09:33:57.849'),(5,3,'user','Thanh toán VNPay như thế nào?','2026-12-05 09:33:57.886'),(6,3,'assistant','Hiện hỗ trợ chuyển khoản ngân hàng và VNPay. Bạn chọn phương thức tại bước thanh toán.','2026-12-05 09:33:57.903'),(7,4,'user','Gợi ý tour đi Hạ Long hoặc Sapa khoảng 3 ngày','2026-12-08 17:16:01.726'),(8,4,'assistant','Mình rất tiếc, nhưng trong danh sách tour hiện có, mình không có tour đến Hạ Long. Tuy nhiên, mình có tour đến Sa Pa mà bạn có thể tham khảo:\n\n**Tour Sa Pa - Fansipan - bản Cát Cát (3N2Đ)**  \n- **Số ngày:** 3  \n- **Giá:** 5.490.000 VNĐ  \n- **Khởi hành từ:** Thành phố Hồ Chí Minh  \n- **Điểm đến:** Sa Pa  \n\nNếu bạn quan tâm đến tour này hoặc cần thêm thông tin gì, hãy cho mình biết nhé!','2026-12-08 17:16:08.520'),(9,5,'user','có tour nào miền bắc không','2026-12-09 09:40:14.672'),(10,5,'assistant','Mình có một tour ở miền Bắc mà bạn có thể tham khảo:\n\n- **Tour Sa Pa - Fansipan - bản Cát Cát (3N2Đ)**\n  - **Khởi hành từ:** Thành phố Hồ Chí Minh\n  - **Giá:** 5.490.000 VNĐ\n\nTour này sẽ đưa bạn đến Sa Pa, nơi nổi tiếng với cảnh đẹp thiên nhiên hùng vĩ và bản sắc văn hóa độc đáo của các dân tộc thiểu số. Nếu bạn có nhu cầu or câu hỏi nào khác, hãy cho mình biết nhé!','2026-12-09 09:40:21.086');
/*!40000 ALTER TABLE `chatmessage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chatsession`
--

DROP TABLE IF EXISTS `chatsession`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chatsession` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int DEFAULT NULL,
  `startedAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `sessionKey` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `ChatSession_sessionKey_key` (`sessionKey`),
  KEY `ChatSession_userId_fkey` (`userId`),
  CONSTRAINT `ChatSession_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chatsession`
--

LOCK TABLES `chatsession` WRITE;
/*!40000 ALTER TABLE `chatsession` DISABLE KEYS */;
INSERT INTO `chatsession` VALUES (1,NULL,'2026-12-05 09:33:57.542','c777f080-8691-45ac-a2fa-727f001a044f'),(2,NULL,'2026-12-05 09:33:57.779','115cf222-badd-4e96-af74-41a84532257c'),(3,NULL,'2026-12-05 09:33:57.871','28302f02-d3ef-47ec-b1de-dfadd84493d1'),(4,NULL,'2026-12-08 17:16:01.692','dd932151-264d-442a-bd6d-64b54e15ad60'),(5,2,'2026-12-09 09:40:14.625',NULL);
/*!40000 ALTER TABLE `chatsession` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `emailverificationtoken`
--

DROP TABLE IF EXISTS `emailverificationtoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `emailverificationtoken` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `token` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiredDateTimeUtc` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `EmailVerificationToken_token_key` (`token`),
  KEY `EmailVerificationToken_userId_idx` (`userId`),
  CONSTRAINT `EmailVerificationToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `emailverificationtoken`
--

LOCK TABLES `emailverificationtoken` WRITE;
/*!40000 ALTER TABLE `emailverificationtoken` DISABLE KEYS */;
/*!40000 ALTER TABLE `emailverificationtoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `location`
--

DROP TABLE IF EXISTS `location`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `location` (
  `id` int NOT NULL AUTO_INCREMENT,
  `provinceId` int NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `latitude` decimal(65,30) DEFAULT NULL,
  `longitude` decimal(65,30) DEFAULT NULL,
  `description` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Location_provinceId_fkey` (`provinceId`),
  CONSTRAINT `Location_provinceId_fkey` FOREIGN KEY (`provinceId`) REFERENCES `province` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `location`
--

LOCK TABLES `location` WRITE;
/*!40000 ALTER TABLE `location` DISABLE KEYS */;
INSERT INTO `location` VALUES (1,1,'Thành phố Hồ Chí Minh',NULL,NULL,'Điểm khởi hành',1),(2,2,'Cần Thơ',NULL,NULL,'Điểm đến / khu vực tour Miền Tây',1),(3,1,'Cần Thơ',NULL,NULL,'Điểm đến Cần Thơ',1),(4,1,'Đà Lạt',NULL,NULL,'Điểm đến Đà Lạt',1),(5,1,'Nha Trang',NULL,NULL,'Điểm đến Nha Trang',1),(6,1,'Phú Quốc',NULL,NULL,'Điểm đến Phú Quốc',1),(7,1,'Đà Nẵng',NULL,NULL,'Điểm đến Đà Nẵng',1),(8,1,'Hạ Long',NULL,NULL,'Điểm đến Hạ Long',1),(9,1,'Sa Pa',NULL,NULL,'Điểm đến Sa Pa',1),(10,1,'Huế',NULL,NULL,'Điểm đến Huế',1),(11,1,'Mũi Né',NULL,NULL,'Điểm đến Mũi Né',1),(12,1,'Côn Đảo',NULL,NULL,'Điểm đến Côn Đảo',1);
/*!40000 ALTER TABLE `location` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `newsarticle`
--

DROP TABLE IF EXISTS `newsarticle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `newsarticle` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `thumbnailUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isPublished` tinyint(1) NOT NULL DEFAULT '1',
  `publishedAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `createdAtUtc` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAtUtc` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `NewsArticle_slug_key` (`slug`),
  KEY `NewsArticle_isPublished_publishedAtUtc_idx` (`isPublished`,`publishedAtUtc`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `newsarticle`
--

LOCK TABLES `newsarticle` WRITE;
/*!40000 ALTER TABLE `newsarticle` DISABLE KEYS */;
INSERT INTO `newsarticle` VALUES (1,'Kinh nghiệm du lịch Vịnh Hạ Long mùa thu đông: Ngủ du thuyền và ngắm bình minh trên vịnh','kinh-nghiem-du-lich-vinh-ha-long-mua-thu-dong','Mùa thu đông mang đến cho Vịnh Hạ Long bầu không khí trong lành, nắng dịu nhẹ và làn nước xanh ngọc bích lý tưởng cho hành trình nghỉ dưỡng trên du thuyền 5 sao.','Vịnh Hạ Long vào dịp cuối năm có tiết trời mát mẻ, ít mưa bão và tầm nhìn thoáng đãng, rất thích hợp cho các chuyến du ngoạn bằng du thuyền qua đêm.\n\n1. Lịch trình gợi ý 2 ngày 1 đêm\nNgày đầu tiên, du khách xuất phát từ cảng tàu khách quốc tế Hạ Long, tham quan Hang Sửng Sốt, chèo kayak tại Hang Luồn và ngắm hoàng hôn từ boong tàu.\n\nNgày thứ hai, đừng bỏ lỡ khoảnh khắc đón bình minh trên vịnh cùng lớp tập dưỡng sinh buổi sáng, sau đó ghé thăm Đảo Ti Tốp để chinh phục đỉnh núi ngắm toàn cảnh hàng nghìn hòn đảo đá vôi.\n\n2. Lưu ý khi chuẩn bị hành lý\n- Mang theo áo khoác gió nhẹ vì ban đêm trên biển nhiệt độ xuống thấp hơn đất liền.\n- Chuẩn bị giày thể thao chống trượt để thuận tiện leo bậc đá trong hang động.\n- Đặt tour sớm trước 2–3 tuần để chọn được hạng phòng có ban công riêng.','https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Halong_Bay_in_Vietnam.jpg/1280px-Halong_Bay_in_Vietnam.jpg','Cẩm nang du lịch',1,'2026-12-01 08:00:00.000','2026-12-05 17:20:09.333','2026-12-05 17:20:09.333'),(2,'Săn mây Sapa và chinh phục đỉnh Fansipan: Những điểm check-in không thể bỏ lỡ','san-may-sapa-va-chinh-phuc-dinh-fansipan','Từ biển mây bồng bềnh trên đỉnh Fansipan đến bản Cát Cát bình yên, Sapa luôn biết cách làm say lòng du khách mỗi độ đông về.','Sapa những ngày cuối năm khoác lên mình vẻ đẹp mờ ảo của sương mù và biển mây trắng xóa ôm trọn dãy Hoàng Liên Sơn.\n\nNhững trải nghiệm đáng thử nhất:\n- Đi cáp treo Fansipan: Chỉ mất khoảng 15 phút để chạm tới \"Nóc nhà Đông Dương\" ở độ cao 3.143m, chiêm bái quần thể tâm linh và săn mây vào buổi sáng sớm.\n- Khám phá bản Cát Cát & Tả Van: Tìm hiểu đời sống văn hóa của đồng bào H\'Mông, Dao Đỏ, thưởng thức thắng cố, cá hồi nướng và lẩu cá tầm nóng hổi.\n- Dạo bước đèo Ô Quy Hồ: Một trong tứ đại đỉnh đèo hùng vĩ nhất miền Bắc, nơi đón hoàng hôn rực rỡ giữa núi rừng Tây Bắc.','https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Vietnam_Sapa_1.jpeg/1280px-Vietnam_Sapa_1.jpeg','Điểm đến nổi bật',1,'2026-12-02 09:30:00.000','2026-12-05 17:20:09.380','2026-12-05 17:20:09.380'),(3,'Tràng An – Tam Cốc Ninh Bình: Hành trình về miền di sản cố đô Hoa Lư','trang-an-tam-coc-ninh-binh-hanh-trinh-ve-mien-di-san','Chỉ cách Hà Nội hơn 90km, Ninh Bình sở hữu quần thể danh thắng Tràng An, Hang Múa và Tam Cốc – Bích Động tuyệt đẹp cho chuyến đi 1 đến 2 ngày.','Ninh Bình là lựa chọn hàng đầu cho những ai muốn tìm về thiên nhiên tĩnh lặng và chiều sâu lịch sử.\n\nĐiểm nhấn trong hành trình:\n- Ngồi thuyền nan xuôi dòng Ngô Đồng qua ba hang động tự nhiên tại Tam Cốc hoặc khám phá hệ thống hang xuyên thủy kỳ thú ở Tràng An.\n- Chinh phục gần 500 bậc đá tại Hang Múa để thu vào tầm mắt toàn cảnh cánh đồng và dòng sông uốn lượn bên dưới.\n- Thưởng thức đặc sản địa phương như cơm cháy Ninh Bình, thịt dê núi tái chanh và ốc núi.','https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tam_Coc%2C_Ninh_Binh_%2CVietnam.jpg/1280px-Tam_Coc%2C_Ninh_Binh_%2CVietnam.jpg','Khám phá',1,'2026-12-03 10:15:00.000','2026-12-05 17:20:09.401','2026-12-05 17:20:09.401'),(4,'Đèo Mã Pí Lèng và dòng Nho Quế xanh ngọc: Cung đường huyền thoại Hà Giang','deo-ma-pi-leng-va-dong-nho-que-ha-giang','Hà Giang mùa cuối năm rực rỡ sắc hoa tam giác mạch và hoa cải vàng, nổi bật với cung đèo Mã Pí Lèng hùng vĩ vắt ngang hẻm vực Tu Sản.','Nhắc đến du lịch Đông Bắc, cao nguyên đá Đồng Văn (Hà Giang) luôn là giấc mơ của mọi tín đồ xê dịch.\n\nNhững điểm dừng chân tiêu biểu:\n- Cột cờ Lũng Cú: Điểm cực Bắc thiêng liêng của Tổ quốc.\n- Phố cổ Đồng Văn: Thưởng thức cà phê phố cổ trong tiết trời se lạnh buổi sớm.\n- Đèo Mã Pí Lèng & Sông Nho Quế: Trải nghiệm đi thuyền qua hẻm vực Tu Sản – hẻm vực sâu nhất Đông Nam Á với làn nước xanh ngọc bích đặc trưng.','https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/MaPiLeng%2CHaGiang%2CVietnam.jpg/1280px-MaPiLeng%2CHaGiang%2CVietnam.jpg','Kinh nghiệm phượt',1,'2026-12-04 07:45:00.000','2026-12-05 17:20:09.420','2026-12-05 17:20:09.420');
/*!40000 ALTER TABLE `newsarticle` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` text COLLATE utf8mb4_unicode_ci,
  `isRead` tinyint(1) NOT NULL DEFAULT '0',
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Notification_userId_idx` (`userId`),
  CONSTRAINT `Notification_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notification`
--

LOCK TABLES `notification` WRITE;
/*!40000 ALTER TABLE `notification` DISABLE KEYS */;
INSERT INTO `notification` VALUES (1,3,'Đã thêm vào yêu thích','Tour \"Cần Thơ - Củ Chi - trải nghiệm miền quê (2N1Đ)\" đã được thêm vào danh sách yêu thích của bạn.',1,'2026-10-12 20:09:00.325'),(2,2,'Đã thêm vào yêu thích','Tour \"Cần Thơ - Củ Chi - trải nghiệm miền quê (2N1Đ)\" đã được thêm vào danh sách yêu thích của bạn.',0,'2026-12-08 14:32:51.868'),(3,2,'Đã thêm vào yêu thích','Tour \"Cần Thơ - Củ Chi - trải nghiệm miền quê (2N1Đ)\" đã được thêm vào danh sách yêu thích của bạn.',0,'2026-12-08 14:33:00.155');
/*!40000 ALTER TABLE `notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauthaccount`
--

DROP TABLE IF EXISTS `oauthaccount`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauthaccount` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `provider` enum('GOOGLE','FACEBOOK') COLLATE utf8mb4_unicode_ci NOT NULL,
  `providerUserId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAtUtc` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `OAuthAccount_provider_providerUserId_key` (`provider`,`providerUserId`),
  KEY `OAuthAccount_userId_idx` (`userId`),
  CONSTRAINT `OAuthAccount_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauthaccount`
--

LOCK TABLES `oauthaccount` WRITE;
/*!40000 ALTER TABLE `oauthaccount` DISABLE KEYS */;
/*!40000 ALTER TABLE `oauthaccount` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment`
--

DROP TABLE IF EXISTS `payment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookingId` int NOT NULL,
  `paymentGateway` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paymentMethod` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transactionCode` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `amount` decimal(65,30) DEFAULT NULL,
  `status` enum('PENDING','SUCCESS','FAILED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `paidAtUtc` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Payment_bookingId_idx` (`bookingId`),
  CONSTRAINT `Payment_bookingId_fkey` FOREIGN KEY (`bookingId`) REFERENCES `booking` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment`
--

LOCK TABLES `payment` WRITE;
/*!40000 ALTER TABLE `payment` DISABLE KEYS */;
INSERT INTO `payment` VALUES (1,1,'VNPAY','VNPAY','15702569',7390000.000000000000000000000000000000,'SUCCESS','2026-10-12 18:00:07.077');
/*!40000 ALTER TABLE `payment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `promocode`
--

DROP TABLE IF EXISTS `promocode`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `promocode` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fixedOff` decimal(12,2) DEFAULT NULL,
  `percentOff` decimal(5,2) DEFAULT NULL,
  `maxDiscountAmount` decimal(12,2) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `validFromUtc` datetime(3) DEFAULT NULL,
  `validToUtc` datetime(3) DEFAULT NULL,
  `tourId` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `PromoCode_code_key` (`code`),
  KEY `PromoCode_tourId_idx` (`tourId`),
  KEY `PromoCode_code_idx` (`code`),
  CONSTRAINT `PromoCode_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `promocode`
--

LOCK TABLES `promocode` WRITE;
/*!40000 ALTER TABLE `promocode` DISABLE KEYS */;
INSERT INTO `promocode` VALUES (1,'GIAM10',NULL,10.00,5000000.00,1,NULL,NULL,NULL);
/*!40000 ALTER TABLE `promocode` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `province`
--

DROP TABLE IF EXISTS `province`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `province` (
  `id` int NOT NULL AUTO_INCREMENT,
  `regionId` int NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Province_regionId_fkey` (`regionId`),
  CONSTRAINT `Province_regionId_fkey` FOREIGN KEY (`regionId`) REFERENCES `region` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `province`
--

LOCK TABLES `province` WRITE;
/*!40000 ALTER TABLE `province` DISABLE KEYS */;
INSERT INTO `province` VALUES (1,1,'TP. Hồ Chí Minh'),(2,1,'Cần Thơ');
/*!40000 ALTER TABLE `province` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `refreshtoken`
--

DROP TABLE IF EXISTS `refreshtoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `refreshtoken` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` int NOT NULL,
  `refreshToken` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `accessTokenJti` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiredDateTimeUtc` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `RefreshToken_refreshToken_key` (`refreshToken`),
  KEY `RefreshToken_userId_idx` (`userId`),
  CONSTRAINT `RefreshToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `refreshtoken`
--

LOCK TABLES `refreshtoken` WRITE;
/*!40000 ALTER TABLE `refreshtoken` DISABLE KEYS */;
INSERT INTO `refreshtoken` VALUES ('0e6f1f9d-da28-418d-b54e-abb808b5215f',1,'520807f635f1f98c86f2bd5f43f8dbf57df8b393c6b31bc2648697ef440c10e26766e337e16b3ded956ab6dbd6249366b760a061a416a0dbcf098b0c70289b18','2a0396bc-9f0a-4e87-b934-b46de980fa32','2026-12-15 18:37:07.152'),('0eca6316-77df-42fb-b596-b7064dd80647',1,'0589b316c0c68a05483856673fec054223fe8fd0e7cafc496258bc741c73515ea7fbc346cf3dfc692d3484074d58567fb228dcd3d97cfae7883f99d1ca9af8ff','b251ad79-a781-425f-9448-1b84a612b765','2026-12-12 17:08:33.039'),('1484117e-decb-4f00-bde9-f231ff467109',1,'98b1b5d6a1928aa962b48d0f8ca7cba681d9b1c2588c60ee1d980e1ba9153cafa55bbb6ea0bb5fb40c90e48bc3961dfc47f8a97560cb5e5266f21dd690abe7a4','2f20f5b3-0853-4abc-b63f-304663048cdf','2026-09-11 17:17:55.550'),('19164327-6a30-4a1c-8a2c-a3db875a8841',1,'4b2938cbe13afe74b99b3c2c62daa1e07b1aba67bde4a7e1177f590022f43ece25a210d331cbb7e8ba2299bbd95ab7cfeb647eca4d28e0282b3975403e914270','ab5caba2-d323-45de-b3cf-2d23eb92706e','2026-12-12 10:51:34.458'),('1dc1f27a-1621-48e6-b378-c817befa38cd',1,'b1dda3c89fceac51264012fa156eab9a8dfd1d0a93d1bc2ea222c137175459f5f0a7d6a58787191ab742b2c072cb3e71964abc2a566151bfd2837e46aa1ddc78','4e55e7e8-1bc7-4bfa-871e-4713ea4712c4','2026-09-11 17:17:58.483'),('44228a94-f11b-4522-b77f-b850bdf296c2',1,'783567a7b237d3d774f2ab4fa4b035baa87b032ced46351a202dd448e27503d5f99ec831ba29c73bd912c02c11d7983872b58f90e52c482a505abbb0be3c3ee0','1099f86d-2bdd-4495-b2f7-1201be7edb20','2026-10-19 19:20:52.066'),('82724011-e889-4dfe-90d3-ad931f092a9c',1,'0a9849b00a1a15af2329ce5da1191931d5e38c17078c07f459634903f72cad888333ab65093b2684a95f3ab8c9756ff936c6143b5dd42c2fb48dbf3f5fb707c3','0804c6e1-8f03-4bcc-8aee-687cb37f1f9d','2026-12-15 14:34:55.395'),('9a64e491-e349-45c4-947e-36542e0aa2ac',3,'31b11dcfae13e1e7d50f9682d09611cc293e5ed0effc6c4706c46bc731b9e379c955e5b05705924e3b4efa93ce1666d3b0d725aef52dec374bd7b0110ea8f8b6','52037c98-191e-4912-8594-39b3953019f6','2026-10-19 19:18:49.387'),('bc237186-5602-4d78-823e-d8eeaa6f760f',1,'aab353d397f02bd73a04deea127bcf856a8522be9a281447a4ed02eeef8ee90e1463a1f08baaaa2f4b7566cf0cf810fb98135c242ba656a6f3d0009672dc1933','a1c9452a-20c5-440e-9945-8bd5e9fed124','2026-12-12 09:18:45.111'),('c690c6d7-1654-458f-825b-93b35fb8d752',2,'834738522381e5f9490f1807888f08aa6debd73bc2948536439b43839ea70fb5323135c4f002f6ff2b6524396caa592bd11212adc721af935a413a72cfd0ea03','29d10c7e-9509-4f1f-818d-a69f178caa22','2026-12-12 09:54:26.518'),('c97c62d0-aea6-4cb6-99d9-32db79064b97',3,'a1fafda20d7aae6a03e62250293b308e5ed7b12ae1f57d051dbb7dfce3f8cd8f99f6e755c9821d7721c2401cca4c5b6e31e6bad509ef5e20a8eba239f93f4111','8843134a-eccb-427e-889f-872056d7a7c5','2026-10-19 19:18:20.817'),('d10a1aa4-ed1f-445d-a30a-bc60326a9bba',3,'2f67065cb07fd6880863b23d7d075f782b32734d192f1f4f8bf925381117226017e97437a8f23a62983e2d329dd47f7c5dd82cfddd81625d69e7845f03d0af64','fd0dc7c5-91ad-4f97-9801-c48ff1284628','2026-10-19 19:18:37.579'),('d483af2c-f419-48f3-98fc-73f833909d43',1,'bdc4327dd74f0535afffd0a59f976312ddf6e3c6ed766da1a5a04aafbc758ab6bc5be8c999471b1c34ae7a9faabb282229ead7ca445e529debec79cef0197762','4c43d2e5-eeda-4995-90b8-e2114d78ffa1','2026-10-19 19:20:45.107'),('e415dccc-650b-4bb9-9963-45da37902804',1,'8472a1d412f84804b05d13e367c24d87e817013408e4a476ff7ab907be1574380716943307a7afa0a681c9c217296aafaff09b92ecb3ee395934c5f3b49217c0','07c8a4f3-7449-40e6-a879-5544cdff6670','2026-12-15 17:16:36.785'),('e5fe48c3-0382-4004-984f-52c6b3e1bcad',1,'54a3f5041e59ac6d30f376aed1ef1d07c9917ddfc8cb8c36e5ef84c2c6a20ad08455998b890da3702db8fd774d5b7ab419ceb7e6fe659dad77ecc2eced8a64b0','155e741c-3b0a-4843-bf2a-5db555de422c','2026-12-12 17:25:53.090');
/*!40000 ALTER TABLE `refreshtoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `region`
--

DROP TABLE IF EXISTS `region`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `region` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `region`
--

LOCK TABLES `region` WRITE;
/*!40000 ALTER TABLE `region` DISABLE KEYS */;
INSERT INTO `region` VALUES (1,'Miền Nam');
/*!40000 ALTER TABLE `region` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resetpasswordtoken`
--

DROP TABLE IF EXISTS `resetpasswordtoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resetpasswordtoken` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `token` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiredDateTimeUtc` datetime(3) NOT NULL,
  `isSentEmail` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `ResetPasswordToken_token_key` (`token`),
  KEY `ResetPasswordToken_userId_idx` (`userId`),
  CONSTRAINT `ResetPasswordToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resetpasswordtoken`
--

LOCK TABLES `resetpasswordtoken` WRITE;
/*!40000 ALTER TABLE `resetpasswordtoken` DISABLE KEYS */;
/*!40000 ALTER TABLE `resetpasswordtoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `review`
--

DROP TABLE IF EXISTS `review`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `review` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `tourId` int NOT NULL,
  `rating` int NOT NULL,
  `comment` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Review_userId_tourId_key` (`userId`,`tourId`),
  KEY `Review_tourId_fkey` (`tourId`),
  CONSTRAINT `Review_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Review_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `review`
--

LOCK TABLES `review` WRITE;
/*!40000 ALTER TABLE `review` DISABLE KEYS */;
/*!40000 ALTER TABLE `review` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `supplier`
--

DROP TABLE IF EXISTS `supplier`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `supplier` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('TRANSPORT','HOTEL','RESTAURANT','GUIDE','ACTIVITY') COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `website` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `taxCode` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `supplier`
--

LOCK TABLES `supplier` WRITE;
/*!40000 ALTER TABLE `supplier` DISABLE KEYS */;
INSERT INTO `supplier` VALUES (1,'Developer','TRANSPORT','0977222333','888@gmail.com','Nguyên Xá, Minh Khai, Bắc từ Liêm, Hà Nội','888','8888','888',1,'2026-12-05 17:32:20.065'),(2,'Vietnam Airlines','TRANSPORT','1900 1100','booking@vietnamairlines.example.vn','200 Nguyễn Sơn, Long Biên, Hà Nội','https://www.vietnamairlines.com',NULL,NULL,1,'2026-12-05 17:53:02.630'),(3,'Nhà xe Limousine Sao Việt','TRANSPORT','1900 6746','cskh@saoviet.example.vn','789 Giải Phóng, Hoàng Mai, Hà Nội','https://xesaoviet.com.vn',NULL,NULL,1,'2026-12-05 17:53:02.648'),(4,'Du thuyền Ambassador Hạ Long','HOTEL','0203 3845 999','sales@ambassadorcruise.example.vn','Cảng tàu khách quốc tế Hạ Long, Quảng Ninh','https://ambassadorcruise.com',NULL,NULL,1,'2026-12-05 17:53:02.659'),(5,'Khách sạn Silk Path Grand Sapa','HOTEL','0214 3788 555','info@silkpathhotel.example.vn','Đồi Quan 6, Tổ 10, Sa Pa, Lào Cai','https://silkpathhotel.com',NULL,NULL,1,'2026-12-05 17:53:02.672'),(6,'Nhà hàng Đặc sản Cố Đô','RESTAURANT','0229 3891 234','contact@nhahangcodo.example.vn','Tràng An, Hoa Lư, Ninh Bình','https://nhahangcodo.vn',NULL,NULL,1,'2026-12-05 17:53:02.681');
/*!40000 ALTER TABLE `supplier` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour`
--

DROP TABLE IF EXISTS `tour`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `durationDays` int DEFAULT NULL,
  `basePrice` decimal(65,30) DEFAULT NULL,
  `maxPeople` int DEFAULT NULL,
  `thumbnailUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ratingAvg` double DEFAULT NULL,
  `totalReviews` int DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT NULL,
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `departureLocationId` int NOT NULL,
  `destinationLocationId` int NOT NULL,
  `tourLine` enum('PREMIUM','STANDARD','ECONOMY','GOOD_VALUE') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transportType` enum('BUS','FLIGHT','MIXED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cancellationPolicy` text COLLATE utf8mb4_unicode_ci,
  `exclusions` text COLLATE utf8mb4_unicode_ci,
  `inclusions` text COLLATE utf8mb4_unicode_ci,
  `isFeatured` tinyint(1) NOT NULL DEFAULT '0',
  `singleRoomSupplement` decimal(12,2) DEFAULT NULL,
  `childPrice` decimal(12,2) DEFAULT NULL,
  `infantPrice` decimal(12,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Tour_departureLocationId_idx` (`departureLocationId`),
  KEY `Tour_destinationLocationId_idx` (`destinationLocationId`),
  KEY `Tour_tourLine_idx` (`tourLine`),
  KEY `Tour_transportType_idx` (`transportType`),
  KEY `Tour_basePrice_idx` (`basePrice`),
  CONSTRAINT `Tour_departureLocationId_fkey` FOREIGN KEY (`departureLocationId`) REFERENCES `location` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Tour_destinationLocationId_fkey` FOREIGN KEY (`destinationLocationId`) REFERENCES `location` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour`
--

LOCK TABLES `tour` WRITE;
/*!40000 ALTER TABLE `tour` DISABLE KEYS */;
INSERT INTO `tour` VALUES (1,'Miền Tây: Cần Thơ - Cà Mau - Đất Mũi (4N3Đ)','demo-mien-tay-4n3d','Miền Tây: Cần Thơ - Cà Mau - Đất Mũi (4N3Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',4,4790000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',4.2,35,1,'2026-09-04 17:12:43.851',1,3,'STANDARD','BUS',NULL,NULL,NULL,1,958000.00,NULL,NULL),(2,'Đà Lạt mộng mơ - Langbiang - Thung lũng Tình yêu (3N2Đ)','demo-da-lat-3n2d','Đà Lạt mộng mơ - Langbiang - Thung lũng Tình yêu (3N2Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',3,3290000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',4.3,52,1,'2026-09-04 17:12:43.874',1,4,'GOOD_VALUE','BUS',NULL,NULL,NULL,1,658000.00,NULL,NULL),(3,'Nha Trang biển xanh - VinWonders - Vịnh Nha Phu (4N3Đ)','demo-nha-trang-4n3d','Nha Trang biển xanh - VinWonders - Vịnh Nha Phu (4N3Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',4,5890000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200',4.4,69,1,'2026-09-04 17:12:43.888',1,5,'PREMIUM','BUS',NULL,NULL,NULL,1,1178000.00,NULL,NULL),(4,'Phú Quốc nghỉ dưỡng - Cáp treo Hòn Thơm (3N2Đ)','demo-phu-quoc-3n2d','Phú Quốc nghỉ dưỡng - Cáp treo Hòn Thơm (3N2Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',3,6990000.000000000000000000000000000000,30,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',4.5,86,1,'2026-09-04 17:12:43.903',1,6,'PREMIUM','FLIGHT',NULL,NULL,NULL,1,1398000.00,NULL,NULL),(5,'Đà Nẵng - Hội An - Bà Nà Hills (4N3Đ)','demo-da-nang-hoi-an-4n3d','Đà Nẵng - Hội An - Bà Nà Hills (4N3Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',4,6290000.000000000000000000000000000000,30,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',4.6000000000000005,103,1,'2026-09-04 17:12:43.918',1,7,'STANDARD','FLIGHT',NULL,NULL,NULL,1,1258000.00,NULL,NULL),(6,'Hạ Long - Yên Tử - du thuyền ngủ đêm (3N2Đ)','demo-ha-long-yen-tu-3n2d','Hạ Long - Yên Tử - du thuyền ngủ đêm (3N2Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',3,7590000.000000000000000000000000000000,30,'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200',4.7,120,1,'2026-09-04 17:12:43.934',1,8,'PREMIUM','FLIGHT',NULL,NULL,NULL,0,1518000.00,NULL,NULL),(7,'Sa Pa - Fansipan - bản Cát Cát (3N2Đ)','demo-sa-pa-fansipan-3n2d','Sa Pa - Fansipan - bản Cát Cát (3N2Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',3,5490000.000000000000000000000000000000,30,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',4.8,137,1,'2026-09-04 17:12:43.946',1,9,'STANDARD','FLIGHT',NULL,NULL,NULL,0,1098000.00,NULL,NULL),(8,'Cố đô Huế - động Phong Nha - Quảng Bình (4N3Đ)','demo-hue-phong-nha-4n3d','Cố đô Huế - động Phong Nha - Quảng Bình (4N3Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',4,5190000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',4.9,154,1,'2026-09-04 17:12:43.959',1,10,'STANDARD','BUS',NULL,NULL,NULL,0,1038000.00,NULL,NULL),(9,'Mũi Né - Bàu Trắng - đồi cát bay (2N1Đ)','demo-mui-ne-2n1d','Mũi Né - Bàu Trắng - đồi cát bay (2N1Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',2,2190000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200',4.2,171,1,'2026-09-04 17:12:43.970',1,11,'ECONOMY','BUS',NULL,NULL,NULL,0,438000.00,NULL,NULL),(10,'Côn Đảo linh thiêng - biển Đầm Trầu (3N2Đ)','demo-con-dao-3n2d','Côn Đảo linh thiêng - biển Đầm Trầu (3N2Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',3,8290000.000000000000000000000000000000,30,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',4.3,188,1,'2026-09-04 17:12:43.982',1,12,'PREMIUM','FLIGHT',NULL,NULL,NULL,0,1658000.00,NULL,NULL),(11,'Cần Thơ - Củ Chi - trải nghiệm miền quê (2N1Đ)','demo-can-tho-cu-chi-2n1d','Cần Thơ - Củ Chi - trải nghiệm miền quê (2N1Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',2,1890000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',4.4,205,1,'2026-09-04 17:12:43.998',1,3,'ECONOMY','BUS',NULL,NULL,NULL,0,378000.00,NULL,NULL),(12,'Nha Trang - Đà Lạt: biển và cao nguyên (5N4Đ)','demo-nha-trang-da-lat-5n4d','Nha Trang - Đà Lạt: biển và cao nguyên (5N4Đ). Chương trình trọn gói, lịch khởi hành linh hoạt và nhiều ưu đãi cho gia đình.',5,7390000.000000000000000000000000000000,45,'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200',4.5,222,1,'2026-09-04 17:12:44.017',1,5,'GOOD_VALUE','BUS',NULL,NULL,NULL,0,1478000.00,NULL,NULL);
/*!40000 ALTER TABLE `tour` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `touraccommodation`
--

DROP TABLE IF EXISTS `touraccommodation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `touraccommodation` (
  `id` int NOT NULL AUTO_INCREMENT,
  `itineraryId` int NOT NULL,
  `supplierId` int DEFAULT NULL,
  `hotelName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `starRating` int DEFAULT NULL,
  `roomType` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `checkInNote` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `checkOutNote` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mapUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `TourAccommodation_itineraryId_idx` (`itineraryId`),
  KEY `TourAccommodation_supplierId_fkey` (`supplierId`),
  CONSTRAINT `TourAccommodation_itineraryId_fkey` FOREIGN KEY (`itineraryId`) REFERENCES `touritinerary` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `TourAccommodation_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `touraccommodation`
--

LOCK TABLES `touraccommodation` WRITE;
/*!40000 ALTER TABLE `touraccommodation` DISABLE KEYS */;
INSERT INTO `touraccommodation` VALUES (1,1,5,'Khách sạn tiêu chuẩn tại Cần Thơ',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Cần Thơ',NULL),(2,5,5,'Khách sạn tiêu chuẩn tại Đà Lạt',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Đà Lạt',NULL),(3,8,5,'Khách sạn tiêu chuẩn tại Nha Trang',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Nha Trang',NULL),(4,12,5,'Khách sạn tiêu chuẩn tại Phú Quốc',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Phú Quốc',NULL),(5,15,5,'Khách sạn tiêu chuẩn tại Đà Nẵng',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Đà Nẵng',NULL),(6,19,5,'Khách sạn tiêu chuẩn tại Hạ Long',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Hạ Long',NULL),(7,22,5,'Khách sạn tiêu chuẩn tại Sa Pa',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Sa Pa',NULL),(8,25,5,'Khách sạn tiêu chuẩn tại Huế',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Huế',NULL),(9,29,5,'Khách sạn tiêu chuẩn tại Mũi Né',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Mũi Né',NULL),(10,31,5,'Khách sạn tiêu chuẩn tại Côn Đảo',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Côn Đảo',NULL),(11,34,5,'Khách sạn tiêu chuẩn tại Cần Thơ',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Cần Thơ',NULL),(12,36,5,'Khách sạn tiêu chuẩn tại Nha Trang',4,'Deluxe Twin / Double','Nhận phòng từ 14:00','Trả phòng trước 12:00','Trung tâm Nha Trang',NULL);
/*!40000 ALTER TABLE `touraccommodation` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourembedding`
--

DROP TABLE IF EXISTS `tourembedding`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourembedding` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `embedding` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `contentChunk` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `TourEmbedding_tourId_fkey` (`tourId`),
  CONSTRAINT `TourEmbedding_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourembedding`
--

LOCK TABLES `tourembedding` WRITE;
/*!40000 ALTER TABLE `tourembedding` DISABLE KEYS */;
/*!40000 ALTER TABLE `tourembedding` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourimage`
--

DROP TABLE IF EXISTS `tourimage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourimage` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `imageUrl` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isThumbnail` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `TourImage_tourId_fkey` (`tourId`),
  CONSTRAINT `TourImage_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourimage`
--

LOCK TABLES `tourimage` WRITE;
/*!40000 ALTER TABLE `tourimage` DISABLE KEYS */;
INSERT INTO `tourimage` VALUES (1,1,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(2,1,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(3,2,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(4,2,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(5,3,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(6,3,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(7,4,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(8,4,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(9,5,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(10,5,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(11,6,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(12,6,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(13,7,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(14,7,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(15,8,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(16,8,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(17,9,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(18,9,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(19,10,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(20,10,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(21,11,'https://images.unsplash.com/photo-1583417319070-4a69db38a2c6?w=1200',1),(22,11,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0),(23,12,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',1),(24,12,'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',0);
/*!40000 ALTER TABLE `tourimage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `touritinerary`
--

DROP TABLE IF EXISTS `touritinerary`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `touritinerary` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `dayNumber` int NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  KEY `TourItinerary_tourId_fkey` (`tourId`),
  CONSTRAINT `TourItinerary_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `touritinerary`
--

LOCK TABLES `touritinerary` WRITE;
/*!40000 ALTER TABLE `touritinerary` DISABLE KEYS */;
INSERT INTO `touritinerary` VALUES (1,1,1,'Miền Tây: Cần Thơ - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(2,1,2,'Miền Tây: Cần Thơ - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(3,1,3,'Miền Tây: Cần Thơ - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(4,1,4,'Miền Tây: Cần Thơ - chương trình ngày 4','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(5,2,1,'Đà Lạt mộng mơ - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(6,2,2,'Đà Lạt mộng mơ - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(7,2,3,'Đà Lạt mộng mơ - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(8,3,1,'Nha Trang biển xanh - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(9,3,2,'Nha Trang biển xanh - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(10,3,3,'Nha Trang biển xanh - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(11,3,4,'Nha Trang biển xanh - chương trình ngày 4','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(12,4,1,'Phú Quốc nghỉ dưỡng - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(13,4,2,'Phú Quốc nghỉ dưỡng - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(14,4,3,'Phú Quốc nghỉ dưỡng - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(15,5,1,'Đà Nẵng - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(16,5,2,'Đà Nẵng - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(17,5,3,'Đà Nẵng - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(18,5,4,'Đà Nẵng - chương trình ngày 4','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(19,6,1,'Hạ Long - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(20,6,2,'Hạ Long - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(21,6,3,'Hạ Long - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(22,7,1,'Sa Pa - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(23,7,2,'Sa Pa - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(24,7,3,'Sa Pa - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(25,8,1,'Cố đô Huế - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(26,8,2,'Cố đô Huế - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(27,8,3,'Cố đô Huế - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(28,8,4,'Cố đô Huế - chương trình ngày 4','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(29,9,1,'Mũi Né - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(30,9,2,'Mũi Né - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(31,10,1,'Côn Đảo linh thiêng - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(32,10,2,'Côn Đảo linh thiêng - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(33,10,3,'Côn Đảo linh thiêng - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(34,11,1,'Cần Thơ - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(35,11,2,'Cần Thơ - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(36,12,1,'Nha Trang - chương trình ngày 1','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(37,12,2,'Nha Trang - chương trình ngày 2','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(38,12,3,'Nha Trang - chương trình ngày 3','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(39,12,4,'Nha Trang - chương trình ngày 4','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.'),(40,12,5,'Nha Trang - chương trình ngày 5','Ăn sáng, tham quan theo chương trình và hướng dẫn viên địa phương.');
/*!40000 ALTER TABLE `touritinerary` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourmeal`
--

DROP TABLE IF EXISTS `tourmeal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourmeal` (
  `id` int NOT NULL AUTO_INCREMENT,
  `itineraryId` int NOT NULL,
  `supplierId` int DEFAULT NULL,
  `mealType` enum('BREAKFAST','LUNCH','DINNER','SNACK') COLLATE utf8mb4_unicode_ci NOT NULL,
  `restaurantName` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `menuStyle` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dietaryNotes` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `TourMeal_itineraryId_idx` (`itineraryId`),
  KEY `TourMeal_supplierId_fkey` (`supplierId`),
  CONSTRAINT `TourMeal_itineraryId_fkey` FOREIGN KEY (`itineraryId`) REFERENCES `touritinerary` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `TourMeal_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourmeal`
--

LOCK TABLES `tourmeal` WRITE;
/*!40000 ALTER TABLE `tourmeal` DISABLE KEYS */;
INSERT INTO `tourmeal` VALUES (1,1,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(2,5,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(3,8,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(4,12,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(5,15,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(6,19,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(7,22,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(8,25,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(9,29,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(10,31,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(11,34,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL),(12,36,6,'LUNCH','Nhà hàng Đặc sản Địa phương','Thực đơn đặc sản vùng miền 6 món kèm tráng miệng',NULL);
/*!40000 ALTER TABLE `tourmeal` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourschedule`
--

DROP TABLE IF EXISTS `tourschedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourschedule` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `startDate` datetime(3) NOT NULL,
  `endDate` datetime(3) NOT NULL,
  `availableSeats` int DEFAULT NULL,
  `bookedSeats` int DEFAULT NULL,
  `priceOverride` decimal(65,30) DEFAULT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `TourSchedule_startDate_idx` (`startDate`),
  KEY `TourSchedule_tourId_startDate_idx` (`tourId`,`startDate`),
  CONSTRAINT `TourSchedule_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourschedule`
--

LOCK TABLES `tourschedule` WRITE;
/*!40000 ALTER TABLE `tourschedule` DISABLE KEYS */;
INSERT INTO `tourschedule` VALUES (1,1,'2026-10-03 07:00:00.000','2026-10-06 07:00:00.000',45,0,4790000.000000000000000000000000000000,'OPEN'),(2,1,'2026-10-17 07:00:00.000','2026-10-20 07:00:00.000',45,0,4790000.000000000000000000000000000000,'OPEN'),(3,1,'2026-10-31 07:00:00.000','2026-11-03 07:00:00.000',45,0,4790000.000000000000000000000000000000,'OPEN'),(4,1,'2026-11-14 07:00:00.000','2026-11-17 07:00:00.000',45,0,4790000.000000000000000000000000000000,'OPEN'),(5,2,'2026-10-07 07:00:00.000','2026-10-09 07:00:00.000',45,1,3290000.000000000000000000000000000000,'OPEN'),(6,2,'2026-10-21 07:00:00.000','2026-10-23 07:00:00.000',45,1,3290000.000000000000000000000000000000,'OPEN'),(7,2,'2026-11-04 07:00:00.000','2026-11-06 07:00:00.000',45,1,3290000.000000000000000000000000000000,'OPEN'),(8,2,'2026-11-18 07:00:00.000','2026-11-20 07:00:00.000',45,1,3290000.000000000000000000000000000000,'OPEN'),(9,3,'2026-10-11 07:00:00.000','2026-10-14 07:00:00.000',45,2,5890000.000000000000000000000000000000,'OPEN'),(10,3,'2026-10-25 07:00:00.000','2026-10-28 07:00:00.000',45,2,5890000.000000000000000000000000000000,'OPEN'),(11,3,'2026-11-08 07:00:00.000','2026-11-11 07:00:00.000',45,2,5890000.000000000000000000000000000000,'OPEN'),(12,3,'2026-11-22 07:00:00.000','2026-11-25 07:00:00.000',45,2,5890000.000000000000000000000000000000,'OPEN'),(13,4,'2026-10-15 07:00:00.000','2026-10-17 07:00:00.000',30,3,6990000.000000000000000000000000000000,'OPEN'),(14,4,'2026-10-29 07:00:00.000','2026-10-31 07:00:00.000',30,3,6990000.000000000000000000000000000000,'OPEN'),(15,4,'2026-11-12 07:00:00.000','2026-11-14 07:00:00.000',30,3,6990000.000000000000000000000000000000,'OPEN'),(16,4,'2026-11-26 07:00:00.000','2026-11-28 07:00:00.000',30,3,6990000.000000000000000000000000000000,'OPEN'),(17,5,'2026-10-19 07:00:00.000','2026-10-22 07:00:00.000',30,0,6290000.000000000000000000000000000000,'OPEN'),(18,5,'2026-11-02 07:00:00.000','2026-11-05 07:00:00.000',30,0,6290000.000000000000000000000000000000,'OPEN'),(19,5,'2026-11-16 07:00:00.000','2026-11-19 07:00:00.000',30,0,6290000.000000000000000000000000000000,'OPEN'),(20,5,'2026-11-30 07:00:00.000','2026-12-03 07:00:00.000',30,0,6290000.000000000000000000000000000000,'OPEN'),(21,6,'2026-10-23 07:00:00.000','2026-10-25 07:00:00.000',30,1,7590000.000000000000000000000000000000,'OPEN'),(22,6,'2026-11-06 07:00:00.000','2026-11-08 07:00:00.000',30,1,7590000.000000000000000000000000000000,'OPEN'),(23,6,'2026-11-20 07:00:00.000','2026-11-22 07:00:00.000',30,1,7590000.000000000000000000000000000000,'OPEN'),(24,6,'2026-12-04 07:00:00.000','2026-12-06 07:00:00.000',30,1,7590000.000000000000000000000000000000,'OPEN'),(25,7,'2026-11-03 07:00:00.000','2026-11-05 07:00:00.000',30,2,5490000.000000000000000000000000000000,'OPEN'),(26,7,'2026-11-17 07:00:00.000','2026-11-19 07:00:00.000',30,2,5490000.000000000000000000000000000000,'OPEN'),(27,7,'2026-12-01 07:00:00.000','2026-12-03 07:00:00.000',30,2,5490000.000000000000000000000000000000,'OPEN'),(28,7,'2026-12-15 07:00:00.000','2026-12-17 07:00:00.000',30,2,5490000.000000000000000000000000000000,'OPEN'),(29,8,'2026-11-07 07:00:00.000','2026-11-10 07:00:00.000',45,3,5190000.000000000000000000000000000000,'OPEN'),(30,8,'2026-11-21 07:00:00.000','2026-11-24 07:00:00.000',45,3,5190000.000000000000000000000000000000,'OPEN'),(31,8,'2026-12-05 07:00:00.000','2026-12-08 07:00:00.000',45,3,5190000.000000000000000000000000000000,'OPEN'),(32,8,'2026-12-19 07:00:00.000','2026-12-22 07:00:00.000',45,3,5190000.000000000000000000000000000000,'OPEN'),(33,9,'2026-11-11 07:00:00.000','2026-11-12 07:00:00.000',45,0,2190000.000000000000000000000000000000,'OPEN'),(34,9,'2026-11-25 07:00:00.000','2026-11-26 07:00:00.000',45,0,2190000.000000000000000000000000000000,'OPEN'),(35,9,'2026-12-09 07:00:00.000','2026-12-10 07:00:00.000',45,0,2190000.000000000000000000000000000000,'OPEN'),(36,9,'2026-12-23 07:00:00.000','2026-12-24 07:00:00.000',45,0,2190000.000000000000000000000000000000,'OPEN'),(37,10,'2026-11-15 07:00:00.000','2026-11-17 07:00:00.000',30,1,8290000.000000000000000000000000000000,'OPEN'),(38,10,'2026-11-29 07:00:00.000','2026-12-01 07:00:00.000',30,1,8290000.000000000000000000000000000000,'OPEN'),(39,10,'2026-12-13 07:00:00.000','2026-12-15 07:00:00.000',30,1,8290000.000000000000000000000000000000,'OPEN'),(40,10,'2026-12-27 07:00:00.000','2026-12-29 07:00:00.000',30,1,8290000.000000000000000000000000000000,'OPEN'),(41,11,'2026-11-19 07:00:00.000','2026-11-20 07:00:00.000',45,2,1890000.000000000000000000000000000000,'OPEN'),(42,11,'2026-12-03 07:00:00.000','2026-12-04 07:00:00.000',45,2,1890000.000000000000000000000000000000,'OPEN'),(43,11,'2026-12-17 07:00:00.000','2026-12-18 07:00:00.000',45,2,1890000.000000000000000000000000000000,'OPEN'),(44,11,'2026-12-31 07:00:00.000','2027-01-01 07:00:00.000',45,2,1890000.000000000000000000000000000000,'OPEN'),(45,12,'2026-11-23 07:00:00.000','2026-11-27 07:00:00.000',45,4,7390000.000000000000000000000000000000,'OPEN'),(46,12,'2026-12-07 07:00:00.000','2026-12-11 07:00:00.000',45,3,7390000.000000000000000000000000000000,'OPEN'),(47,12,'2026-12-21 07:00:00.000','2026-12-25 07:00:00.000',45,3,7390000.000000000000000000000000000000,'OPEN'),(48,12,'2027-01-04 07:00:00.000','2027-01-08 07:00:00.000',45,3,7390000.000000000000000000000000000000,'OPEN');
/*!40000 ALTER TABLE `tourschedule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourtag`
--

DROP TABLE IF EXISTS `tourtag`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourtag` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourtag`
--

LOCK TABLES `tourtag` WRITE;
/*!40000 ALTER TABLE `tourtag` DISABLE KEYS */;
INSERT INTO `tourtag` VALUES (1,'Tiêu chuẩn',NULL),(2,'Xe du lịch',NULL),(3,'Giá tốt',NULL),(4,'Miền Tây',NULL),(5,'Biển đảo',NULL),(6,'Nghỉ dưỡng',NULL),(7,'Khám phá',NULL),(8,'Văn hóa',NULL),(9,'Cao cấp',NULL),(10,'Gia đình',NULL);
/*!40000 ALTER TABLE `tourtag` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourtagmapping`
--

DROP TABLE IF EXISTS `tourtagmapping`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourtagmapping` (
  `tourId` int NOT NULL,
  `tagId` int NOT NULL,
  PRIMARY KEY (`tourId`,`tagId`),
  KEY `TourTagMapping_tagId_fkey` (`tagId`),
  CONSTRAINT `TourTagMapping_tagId_fkey` FOREIGN KEY (`tagId`) REFERENCES `tourtag` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `TourTagMapping_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourtagmapping`
--

LOCK TABLES `tourtagmapping` WRITE;
/*!40000 ALTER TABLE `tourtagmapping` DISABLE KEYS */;
INSERT INTO `tourtagmapping` VALUES (1,1),(6,1),(11,1),(1,2),(2,2),(6,2),(7,2),(11,2),(12,2),(1,3),(2,3),(3,3),(6,3),(7,3),(8,3),(11,3),(12,3),(1,4),(2,4),(3,4),(4,4),(6,4),(7,4),(8,4),(9,4),(11,4),(12,4),(2,5),(3,5),(4,5),(5,5),(7,5),(8,5),(9,5),(10,5),(12,5),(3,6),(4,6),(5,6),(8,6),(9,6),(10,6),(4,7),(5,7),(9,7),(10,7),(5,8),(10,8);
/*!40000 ALTER TABLE `tourtagmapping` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourtransport`
--

DROP TABLE IF EXISTS `tourtransport`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourtransport` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `supplierId` int DEFAULT NULL,
  `legOrder` int NOT NULL,
  `vehicleType` enum('CAR_4','CAR_7','BUS_16','BUS_29','BUS_45','FLIGHT','TRAIN','BOAT','CABLE_CAR') COLLATE utf8mb4_unicode_ci NOT NULL,
  `vehicleDetail` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seatClass` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `departurePoint` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `arrivalPoint` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `estimatedHours` decimal(65,30) DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  KEY `TourTransport_tourId_idx` (`tourId`),
  KEY `TourTransport_supplierId_fkey` (`supplierId`),
  CONSTRAINT `TourTransport_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `TourTransport_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourtransport`
--

LOCK TABLES `tourtransport` WRITE;
/*!40000 ALTER TABLE `tourtransport` DISABLE KEYS */;
INSERT INTO `tourtransport` VALUES (1,1,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Cần Thơ',4.000000000000000000000000000000,NULL),(2,2,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Đà Lạt',4.000000000000000000000000000000,NULL),(3,3,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Nha Trang',4.000000000000000000000000000000,NULL),(4,4,3,1,'FLIGHT','Vé máy bay khứ hồi + Xe đưa đón sân bay',NULL,'Thành phố Hồ Chí Minh','Phú Quốc',2.000000000000000000000000000000,NULL),(5,5,3,1,'FLIGHT','Vé máy bay khứ hồi + Xe đưa đón sân bay',NULL,'Thành phố Hồ Chí Minh','Đà Nẵng',2.000000000000000000000000000000,NULL),(6,6,3,1,'FLIGHT','Vé máy bay khứ hồi + Xe đưa đón sân bay',NULL,'Thành phố Hồ Chí Minh','Hạ Long',2.000000000000000000000000000000,NULL),(7,7,3,1,'FLIGHT','Vé máy bay khứ hồi + Xe đưa đón sân bay',NULL,'Thành phố Hồ Chí Minh','Sa Pa',2.000000000000000000000000000000,NULL),(8,8,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Huế',4.000000000000000000000000000000,NULL),(9,9,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Mũi Né',4.000000000000000000000000000000,NULL),(10,10,3,1,'FLIGHT','Vé máy bay khứ hồi + Xe đưa đón sân bay',NULL,'Thành phố Hồ Chí Minh','Côn Đảo',2.000000000000000000000000000000,NULL),(11,11,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Cần Thơ',4.000000000000000000000000000000,NULL),(12,12,3,1,'BUS_29','Xe du lịch Limousine đời mới máy lạnh',NULL,'Thành phố Hồ Chí Minh','Nha Trang',4.000000000000000000000000000000,NULL);
/*!40000 ALTER TABLE `tourtransport` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tourvideo`
--

DROP TABLE IF EXISTS `tourvideo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tourvideo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tourId` int NOT NULL,
  `videoUrl` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  KEY `TourVideo_tourId_fkey` (`tourId`),
  CONSTRAINT `TourVideo_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tourvideo`
--

LOCK TABLES `tourvideo` WRITE;
/*!40000 ALTER TABLE `tourvideo` DISABLE KEYS */;
/*!40000 ALTER TABLE `tourvideo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lastName` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('ACTIVE','INACTIVE','BANNED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'INACTIVE',
  `failedLoginCount` int NOT NULL DEFAULT '0',
  `createdAtUtc` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAtUtc` datetime(3) NOT NULL,
  `invitationToken` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `invitationTokenExpiredAtUtc` datetime(3) DEFAULT NULL,
  `emailVerified` tinyint(1) NOT NULL DEFAULT '0',
  `emailVerifiedAtUtc` datetime(3) DEFAULT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` enum('ADMIN','STAFF','USER') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USER',
  `hasPassword` tinyint(1) NOT NULL DEFAULT '1',
  `dateOfBirth` datetime(3) DEFAULT NULL,
  `avatar` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`),
  UNIQUE KEY `User_phone_key` (`phone`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'admin@example.com','$2b$10$C5hO.k0SNRXqZ0qyrZnAOe8sCa7ot2Zma4uAzK1s.fMDloQ6q6cuG','Quản trị','Hệ thống','ACTIVE',0,'2026-09-04 17:12:43.446','2026-10-12 19:19:40.316',NULL,NULL,1,NULL,NULL,'ADMIN',1,NULL,NULL),(2,'hoangxuanhieu0301@gmail.com','$2b$10$wWAkkL2JeaOiDQUCk24Ucue.wTpiQpnBS/INlvZM86je6JwYFBiqK','Hoàng','Hiếu','ACTIVE',0,'2026-10-12 18:00:31.486','2026-12-05 09:54:26.486',NULL,NULL,1,'2026-12-05 09:54:26.456','08125214030','USER',1,NULL,NULL),(3,'phonglk4321@gmail.com','$2b$10$7CnBACcaruLMmV2W.T0Eee93lxGWb1YIFe0hdceYww0ih5SPn27dq','Hoàng','Hiếu','ACTIVE',0,'2026-10-12 19:17:52.358','2026-10-12 19:18:20.787',NULL,NULL,1,'2026-10-12 19:18:20.752','0977333111','USER',1,NULL,NULL);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userbehavior`
--

DROP TABLE IF EXISTS `userbehavior`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userbehavior` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `tourId` int NOT NULL,
  `action` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `UserBehavior_userId_fkey` (`userId`),
  KEY `UserBehavior_tourId_fkey` (`tourId`),
  CONSTRAINT `UserBehavior_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `UserBehavior_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userbehavior`
--

LOCK TABLES `userbehavior` WRITE;
/*!40000 ALTER TABLE `userbehavior` DISABLE KEYS */;
INSERT INTO `userbehavior` VALUES (1,3,11,'wishlist','2026-10-12 20:09:00.364'),(2,3,4,'view','2026-10-12 20:11:32.222'),(3,3,4,'view','2026-10-12 20:11:32.229'),(4,3,7,'view','2026-10-12 20:58:58.803'),(5,3,7,'view','2026-10-12 20:58:58.805'),(6,3,7,'view','2026-10-12 20:59:12.090'),(7,3,7,'view','2026-10-12 20:59:12.089'),(8,2,11,'view','2026-12-05 09:55:16.073'),(9,2,11,'view','2026-12-05 09:55:16.075'),(10,2,11,'view','2026-12-05 20:07:27.209'),(11,2,11,'view','2026-12-05 20:31:48.419'),(12,2,12,'view','2026-12-08 14:21:21.530'),(13,2,12,'view','2026-12-08 14:21:21.533'),(14,2,11,'wishlist','2026-12-08 14:32:51.910'),(15,2,11,'view','2026-12-08 14:32:55.309'),(16,2,11,'view','2026-12-08 14:32:55.311'),(17,2,11,'wishlist','2026-12-08 14:33:00.184'),(18,2,7,'chat_recommendation','2026-12-09 09:40:18.301');
/*!40000 ALTER TABLE `userbehavior` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userpreference`
--

DROP TABLE IF EXISTS `userpreference`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userpreference` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `preferredLocations` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `budgetRange` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `travelStyle` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UserPreference_userId_key` (`userId`),
  CONSTRAINT `UserPreference_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userpreference`
--

LOCK TABLES `userpreference` WRITE;
/*!40000 ALTER TABLE `userpreference` DISABLE KEYS */;
/*!40000 ALTER TABLE `userpreference` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wishlist`
--

DROP TABLE IF EXISTS `wishlist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlist` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `tourId` int NOT NULL,
  `createdAtUtc` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `Wishlist_userId_tourId_key` (`userId`,`tourId`),
  KEY `Wishlist_tourId_fkey` (`tourId`),
  KEY `Wishlist_userId_idx` (`userId`),
  CONSTRAINT `Wishlist_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `tour` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Wishlist_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wishlist`
--

LOCK TABLES `wishlist` WRITE;
/*!40000 ALTER TABLE `wishlist` DISABLE KEYS */;
INSERT INTO `wishlist` VALUES (1,3,11,'2026-10-12 20:09:00.295'),(3,2,11,'2026-12-08 14:33:00.140');
/*!40000 ALTER TABLE `wishlist` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-09 16:42:32
