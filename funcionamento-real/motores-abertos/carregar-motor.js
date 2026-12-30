// K-ONECTOR:motor:apocalipse — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "APOCALIPSE", "key": "apocalipse", "motor": "esbuild", "licenca": "MIT", "fonte": "evanw/esbuild", "uso": "acelerar build/execucao", "repo_dona": "apocalipse", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
