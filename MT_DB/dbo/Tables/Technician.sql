CREATE TABLE [dbo].[Technician] (
    [TechnicianId]   INT              IDENTITY (1, 1) NOT NULL,
    [Technician]     VARCHAR (50)     NOT NULL,
    [TechInChargeId] INT              NULL,
    [IsInCharge]     BIT              NULL,
    [ZoneId]         INT              NOT NULL,
    [OfficeId]       VARCHAR (50)     NULL,
    [MobileNo]       VARCHAR (50)     NULL,
    [IsActive]       BIT              CONSTRAINT [DF_Technician_IsActive] DEFAULT ((1)) NOT NULL,
    [CrDt]           DATETIME         NOT NULL,
    [CrBy]           UNIQUEIDENTIFIER NOT NULL,
    [EditDt]         DATETIME         NULL,
    [EditBy]         UNIQUEIDENTIFIER NULL,
    CONSTRAINT [PK_Technician] PRIMARY KEY CLUSTERED ([TechnicianId] ASC)
);

