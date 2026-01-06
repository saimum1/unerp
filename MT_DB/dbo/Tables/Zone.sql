CREATE TABLE [dbo].[Zone] (
    [ZoneId]   INT              IDENTITY (1, 1) NOT NULL,
    [Zone]     VARCHAR (50)     NOT NULL,
    [UnitId]   INT              NOT NULL,
    [IsActive] BIT              CONSTRAINT [DF_Zone_IsActive] DEFAULT ((1)) NOT NULL,
    [CrDt]     DATETIME         NOT NULL,
    [CrBy]     UNIQUEIDENTIFIER NOT NULL,
    [EditDt]   DATETIME         NULL,
    [EditBy]   UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Zone] PRIMARY KEY CLUSTERED ([ZoneId] ASC)
);

