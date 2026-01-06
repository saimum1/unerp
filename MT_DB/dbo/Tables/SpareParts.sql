CREATE TABLE [dbo].[SpareParts] (
    [PartId]   INT              IDENTITY (1, 1) NOT NULL,
    [Parts]    VARCHAR (200)    NULL,
    [IsActive] BIT              CONSTRAINT [DF_Partslist_IsActive] DEFAULT ((1)) NOT NULL,
    [CrDt]     DATETIME         NULL,
    [CrBy]     UNIQUEIDENTIFIER NULL,
    [EditDt]   DATETIME         NULL,
    [EditBy]   UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Partslist] PRIMARY KEY CLUSTERED ([PartId] ASC)
);

