CREATE TABLE [dbo].[Projects] (
    [Id]          INT            IDENTITY (1, 1) NOT NULL,
    [Name]        NVARCHAR (100) NOT NULL,
    [Description] NVARCHAR (200) NULL,
    [CreatedAt]   DATETIME       DEFAULT (getdate()) NOT NULL,
    [IsSelected]  BIT            CONSTRAINT [DF_Projects_IsSelected] DEFAULT ((1)) NOT NULL,
    [IsDeleted]   BIT            DEFAULT ((0)) NOT NULL,
    PRIMARY KEY CLUSTERED ([Id] ASC)
);

