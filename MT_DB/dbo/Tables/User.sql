CREATE TABLE [dbo].[User] (
    [Id]           INT          IDENTITY (1, 1) NOT NULL,
    [UserId]       VARCHAR (50) NULL,
    [UserName]     VARCHAR (50) NULL,
    [Password]     VARCHAR (50) NULL,
    [Role]         VARCHAR (50) NULL,
    [Unit]         VARCHAR (50) NULL,
    [TechnicianId] INT          NULL
);

