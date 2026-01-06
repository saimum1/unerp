CREATE TABLE [dbo].[Menus] (
    [Id]                     INT            IDENTITY (1, 1) NOT NULL,
    [ProjectId]              INT            NOT NULL,
    [Name]                   NVARCHAR (100) NOT NULL,
    [Route]                  NVARCHAR (200) NULL,
    [PermissionKey]          NVARCHAR (100) NOT NULL,
    [Icon]                   NVARCHAR (50)  NULL,
    [ParentKey]              NVARCHAR (100) NULL,
    [CreatedAt]              DATETIME       DEFAULT (getdate()) NOT NULL,
    [IsSelected]             BIT            CONSTRAINT [DF_Menus_IsSelected] DEFAULT ((1)) NOT NULL,
    [IsDeleted]              BIT            DEFAULT ((0)) NOT NULL,
    [Functionpermissionkeys] NVARCHAR (MAX) NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC),
    UNIQUE NONCLUSTERED ([PermissionKey] ASC)
);

