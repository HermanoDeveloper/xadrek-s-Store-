
#!/usr/bin/env python3
import os

# CONFIG
nome_padrao = "produto"            # Vai ficar foto-1.jpg, foto-2.jpg...
extensoes = ('.jpg', '.jpeg', '.png', '.webp', '.heic', '.JPG', '.PNG') # aceita maiúscula também

def renomear_fotos():
    pasta = "." # pasta atual onde você rodou o script
    
    # Pega todas as fotos da pasta e ordena por nome
    arquivos = [f for f in os.listdir(pasta) if os.path.isfile(f) and f.lower().endswith(extensoes)]
    arquivos.sort() # troca pra sorted(key=os.path.getctime) se quiser por data de criação

    if not arquivos:
        print("Nenhuma foto encontrada na pasta.")
        return

    print(f"Encontradas {len(arquivos)} fotos. Iniciando...\n")

    contador = 1
    for nome_antigo in arquivos:
        _, extensao = os.path.splitext(nome_antigo)
        nome_novo = f"{nome_padrao}-{contador}{extensao.lower()}"
        
        # Evita sobrescrever se já existir foto-1
        while os.path.exists(nome_novo):
            contador += 1
            nome_novo = f"{nome_padrao}-{contador}{extensao.lower()}"

        os.rename(nome_antigo, nome_novo)
        print(f"Renomeado: {nome_antigo} -> {nome_novo}")
        contador += 1

    print("\nPronto! Todas as fotos foram renomeadas.")

if __name__ == "__main__":
    renomear_fotos()

