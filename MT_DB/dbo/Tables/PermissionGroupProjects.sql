CREATE TABLE [dbo].[PermissionGroupProjects] (
    [Id]                INT IDENTITY (1, 1) NOT NULL,
    [PermissionGroupId] INT NULL,
    [ProjectId]         INT NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC),
    FOREIGN KEY ([PermissionGroupId]) REFERENCES [dbo].[PermissionGroups] ([Id])
);

