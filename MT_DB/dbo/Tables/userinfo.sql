CREATE TABLE [dbo].[userinfo] (
    [Id]                INT              IDENTITY (1, 1) NOT NULL,
    [Guid]              UNIQUEIDENTIFIER CONSTRAINT [DF__userinfo__Guid__6E8B6712] DEFAULT (newid()) NOT NULL,
    [UserCode]          NVARCHAR (100)   NOT NULL,
    [Email]             NVARCHAR (200)   NOT NULL,
    [PasswordHash]      NVARCHAR (MAX)   NOT NULL,
    [FullName]          NVARCHAR (200)   NULL,
    [ProjectListId]     UNIQUEIDENTIFIER NULL,
    [PhotoUrl]          NVARCHAR (500)   NULL,
    [PermissionGroupId] INT              NULL,
    [UnitId]            INT              NULL,
    [IsActive]          BIT              CONSTRAINT [DF__userinfo__IsActi__6F7F8B4B] DEFAULT ((1)) NOT NULL,
    [CreatedAt]         DATETIME         CONSTRAINT [DF__userinfo__Create__7073AF84] DEFAULT (getdate()) NOT NULL,
    [UpdatedAt]         DATETIME         NULL,
    [RoleId]            INT              NULL,
    [ZoneId]            NVARCHAR (255)   NULL,
    CONSTRAINT [PK__userinfo__3214EC07A27A1238] PRIMARY KEY CLUSTERED ([Id] ASC),
    CONSTRAINT [UQ__userinfo__1DF52D0C450818A5] UNIQUE NONCLUSTERED ([UserCode] ASC),
    CONSTRAINT [UQ__userinfo__A9D10534EA399684] UNIQUE NONCLUSTERED ([Email] ASC)
);

