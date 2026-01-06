CREATE TABLE [dbo].[Operator] (
    [OperatorId] INT              IDENTITY (1, 1) NOT NULL,
    [Operator]   VARCHAR (50)     NOT NULL,
    [ZoneId]     INT              NOT NULL,
    [OfficeId]   VARCHAR (50)     NULL,
    [MobileNo]   VARCHAR (50)     NULL,
    [Email]      VARCHAR (50)     NULL,
    [IsActive]   BIT              CONSTRAINT [DF_Operator_IsActive] DEFAULT ((1)) NOT NULL,
    [CrDt]       DATETIME         NOT NULL,
    [CrBy]       UNIQUEIDENTIFIER NOT NULL,
    [EditDt]     DATETIME         NULL,
    [EditBy]     UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Operator] PRIMARY KEY CLUSTERED ([OperatorId] ASC)
);

