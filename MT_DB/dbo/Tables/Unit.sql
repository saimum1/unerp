CREATE TABLE [dbo].[Unit] (
    [UnitId]   INT              IDENTITY (1, 1) NOT NULL,
    [UnitName] VARCHAR (50)     NOT NULL,
    [FullName] VARCHAR (50)     NULL,
    [IsActive] BIT              CONSTRAINT [DF_Unit_IsActive] DEFAULT ((1)) NOT NULL,
    [CrDt]     DATETIME         NOT NULL,
    [CrBy]     UNIQUEIDENTIFIER NOT NULL,
    [EditDt]   DATETIME         NULL,
    [EditBy]   UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Unit] PRIMARY KEY CLUSTERED ([UnitId] ASC)
);

