CREATE TABLE [dbo].[PermissionGroupMenus] (
    [Id]                       INT            IDENTITY (1, 1) NOT NULL,
    [PermissionGroupProjectId] INT            NULL,
    [MenuId]                   INT            NULL,
    [IsSelected]               BIT            NULL,
    [PermissionKeys]           NVARCHAR (MAX) NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC),
    FOREIGN KEY ([PermissionGroupProjectId]) REFERENCES [dbo].[PermissionGroupProjects] ([Id])
);

