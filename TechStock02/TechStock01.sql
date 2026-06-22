DROP DATABASE TechStock01
go

CREATE DATABASE TechStock01
go

USE  TechStock01
go 

CREATE TABLE TipoUsuario
(
	TipoId INT IDENTITY(100, 10) PRIMARY KEY, 
	NomeTipo VARCHAR(40) UNIQUE
)
GO

CREATE TABLE Usuario
(
	UsuarioId INT IDENTITY(1000, 10) PRIMARY KEY,
	Nome  NVARCHAR(100) NOT NULL,
	Email VARCHAR(255) UNIQUE NOT NULL,
	Senha VARBINARY(32) NOT NULL,
	DataNascimento DATE,
	TipoId INT NOT NULL,

	CONSTRAINT FK_Usuario_TipoUsuario_TipoId FOREIGN KEY (TipoId) REFERENCES TipoUsuario(TipoId)
)
GO

CREATE TABLE Produto 
(

	ProdutoId INT IDENTITY(1,1) PRIMARY KEY,
	Nome NVARCHAR(100) NOT NULL,
	Descricao NVARCHAR(MAX),
	DataCriacao DATE DEFAULT GETDATE(),
	Preco DECIMAL(10,2) NOT NULL,
	Quantidade INT,
	Imagem VARBINARY (MAX) NOT NULL, 
	UsuarioId INT NOT NULL

	CONSTRAINT FK_Produto_Usuario_UsuarioId FOREIGN KEY (UsuarioId) REFERENCES Usuario(UsuarioId)
)
GO

INSERT INTO TipoUsuario (NomeTipo)
VALUES
('adm'),
('responsavel')
GO

SELECT * FROM TipoUsuario
GO

INSERT INTO Usuario(Nome, Email, Senha, DataNascimento, TipoId)
VALUES
('adm',  'adm@gmail.com', HASHBYTES('SHA2_256', '123'), '08-12-2040', 100),
('gui', 'gui@gmail.com', HASHBYTES('SHA2_256', '123'), '09-12-2040', 110)
GO

SELECT * FROM Usuario
GO

INSERT INTO Produto (Nome, Descricao, Imagem, Preco, Quantidade, UsuarioId) VALUES
('Mouse Razer DeathAdder V3', 'Mouse ergonômico de alta performance', 0x, 699.90, 15, 1000),
('Teclado Corsair K70 RGB', 'Teclado mecânico switch Cherry MX', 0x, 899.90, 8, 1000),
('Monitor ASUS TUF Gaming 27', 'Monitor 165Hz IPS 1ms', 0x, 1699.00, 10, 1000),
('Headset SteelSeries Arctis Nova 7', 'Headset gamer sem fio premium', 0x, 1499.90, 6, 1000),
('Webcam Razer Kiyo Pro', 'Webcam com sensor de luz adaptável', 0x, 999.00, 12, 1000);

SELECT * FROM Produto
GO