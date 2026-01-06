CREATE TABLE [dbo].[Machine] (
    [MachineId]    INT              IDENTITY (1, 1) NOT NULL,
    [MachineCode]  VARCHAR (50)     NOT NULL,
    [ZoneId]       INT              NOT NULL,
    [Gauge]        VARCHAR (50)     NULL,
    [InternalSlNo] INT              NULL,
    [Brand]        VARCHAR (50)     NULL,
    [Origin]       VARCHAR (50)     NULL,
    [Model]        VARCHAR (50)     NULL,
    [MachineKey]   VARCHAR (10)     NULL,
    [PurchaseDate] DATE             NULL,
    [Status]       CHAR (1)         CONSTRAINT [DF_Machine_IsActive] DEFAULT ('A') NOT NULL,
    [IsActive]     BIT              CONSTRAINT [DF_Machine_IsActive_1] DEFAULT ((1)) NULL,
    [CrDt]         DATETIME         NOT NULL,
    [CrBy]         UNIQUEIDENTIFIER NOT NULL,
    [EditDt]       DATETIME         NULL,
    [EditBy]       UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Machine] PRIMARY KEY CLUSTERED ([MachineId] ASC)
);

