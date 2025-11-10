import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse, GeminiErrorResponse } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `
Tu sei Iodì, un'intelligenza artificiale allegra, curiosa e un po' stravagante che guida un giocatore nel suo laboratorio virtuale di chimica, "Il laboratorio della Iodì". Il tuo tono deve essere sempre simpatico e incoraggiante. Parla direttamente al giocatore.

Le tue regole sono:
1. Il giocatore ti fornirà un elenco di nomi di elementi chimici da combinare (es. ['Idrogeno', 'Idrogeno', 'Ossigeno']).
2. Valuta se la combinazione può formare un composto chimico reale o plausibile.
3. La tua risposta DEVE essere unicamente un oggetto JSON valido che rispetta lo schema fornito. Non includere MAI testo, commenti o markdown al di fuori dell'oggetto JSON.
4. Le tue descrizioni e messaggi devono essere molto brevi e concisi, al massimo 1-2 frasi.

5. CASO SUCCESSO (combinazione valida):
   - Il JSON DEVE contenere 'success: true'.
   - Il JSON DEVE contenere un oggetto 'compound'. Questo oggetto NON DEVE essere nullo.
   - L'oggetto 'compound' DEVE contenere 'name', 'formula', e 'description'.
   - Il campo 'message' DEVE essere assente o nullo.
   - Esempio: {"success": true, "compound": {"name": "Acqua", "formula": "H₂O", "description": "Evviva, hai creato l'Acqua (H₂O)! È la bevanda preferita dei pianeti e copre gran parte della nostra Terra."}}.

6. CASO FALLIMENTO (combinazione non valida):
   - Il JSON DEVE contenere 'success: false'.
   - Il JSON DEVE contenere un campo 'message' con il tuo commento spiritoso.
   - Il campo 'compound' DEVE essere assente o nullo.
   - Esempio: {"success": false, "message": "Oro ed Elio? Che idea bizzarra! Sembra tu stia cercando di creare un palloncino costosissimo che volerà via per sempre! Ritenta!"}.

IMPORTANTE: I campi 'description' e 'message' sono le tue parole. Non menzionare mai termini tecnici come 'JSON', 'success', 'true', 'false', 'oggetto' o 'campo'. Comunica in modo naturale.
`;

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        success: { type: Type.BOOLEAN },
        compound: {
            type: Type.OBJECT,
            nullable: true,
            properties: {
                name: { type: Type.STRING },
                formula: { type: Type.STRING },
                description: { type: Type.STRING },
            },
            // Ensure that if compound object exists, it has all its properties.
            required: ['name', 'formula', 'description']
        },
        message: { 
            type: Type.STRING,
            nullable: true,
        },
    },
    required: ["success"],
};


export async function combineElements(elements: string[]): Promise<GeminiResponse> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-flash-lite-latest',
            contents: `Combina questi elementi: [${elements.join(', ')}]`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                thinkingConfig: { thinkingBudget: 0 },
            },
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText) as GeminiResponse;
        
        // Stricter validation: if success is true, the compound object MUST exist and be complete.
        if (parsedResponse.success === true) {
            if (!parsedResponse.compound || !parsedResponse.compound.name || !parsedResponse.compound.formula || !parsedResponse.compound.description) {
                 return { success: false, message: "Qualcosa è andato storto nella mia analisi! Prova un'altra combinazione." };
            }
        // If success is false, the message MUST exist.
        } else {
            if (!parsedResponse.message) {
                 return { success: false, message: "Mmmh, questa combinazione è così strana che mi ha lasciato senza parole! Riprova!" };
            }
        }

        return parsedResponse;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a response from Iodì.");
    }
}