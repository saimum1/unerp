CREATE TABLE [dbo].[PermissionGroups] (
    [Id]        INT            IDENTITY (1, 1) NOT NULL,
    [GroupName] NVARCHAR (255) NULL,
    [CreatedAt] DATETIME       DEFAULT (getdate()) NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC)
);

