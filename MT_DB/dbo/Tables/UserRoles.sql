CREATE TABLE [dbo].[UserRoles] (
    [Id]                INT              IDENTITY (1, 1) NOT NULL,
    [Guid]              UNIQUEIDENTIFIER DEFAULT (newid()) NOT NULL,
    [RoleName]          NVARCHAR (100)   NOT NULL,
    [ShortName]         NVARCHAR (100)   NOT NULL,
    [Description]       NVARCHAR (200)   NOT NULL,
    [PermissionGroupId] INT              NULL,
    [CreatedAt]         DATETIME         DEFAULT (getdate()) NOT NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC),
    UNIQUE NONCLUSTERED ([ShortName] ASC)
);

