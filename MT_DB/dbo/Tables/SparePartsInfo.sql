CREATE TABLE [dbo].[SparePartsInfo] (
    [SparePartId] INT            IDENTITY (1, 1) NOT NULL,
    [RepairId]    INT            NOT NULL,
    [PartId]      INT            NOT NULL,
    [PartName]    NVARCHAR (200) NULL,
    [Quantity]    INT            DEFAULT ((1)) NOT NULL,
    [IsActive]    BIT            DEFAULT ((1)) NULL,
    [CrDt]        DATETIME       DEFAULT (getdate()) NULL,
    [CrBy]        NVARCHAR (50)  NULL,
    [EditDt]      DATETIME       NULL,
    [EditBy]      NVARCHAR (50)  NULL,
    PRIMARY KEY CLUSTERED ([SparePartId] ASC)
);

