import {Request, Response} from 'express';
import connection from './config/database';
import {RequestType} from "./types/requestType"

class Controller{
    static async getData(req: Request, res: Response){
        try{
            const requestType = Number(req.params.requestType);
            let input="";

            switch(requestType){
                case RequestType.SEM_SEGURO_ASSINADO:
                    input = `SELECT codSenador, nome 
                            FROM Senador LEFT JOIN Seguro ON codSenador = fk_Senador_codSenador 
                            WHERE fk_Senador_codSenador IS NULL;`;
                break;
                case RequestType.VIAGENS_SUICA:
                    input = `select distinct nome 
                            from Senador join Passagem on codSenador=fk_Senador_codSenador join Trechos on voucher=fk_Passagem_voucher 
                            where codChegada ="GVA" or codSaida="GVA";`;
                break;
                case RequestType.TRAJETOS_ORDEM_VOOS:
                    input = `SELECT nome, voucher, ciaAerea, Ordem, codSaida, codChegada FROM Passagem 
                            JOIN Senador ON fk_Senador_codSenador = codSenador
                            JOIN Trechos ON voucher = fk_Passagem_voucher
                            ORDER BY nome, voucher, Ordem desc;`;
                break;
                case RequestType.NEGOCIOS_EMPRESAS_CPF:
                    input = `select B.nome,count(*) as relacao 
                            from Senador S join Contrata C on codSenador=C.fk_Senador_codSenador join Beneficiario B on fk_Beneficiario_documento=B.documento 
                            group by B.nome 
                            order by relacao desc;`;
                break;
                case RequestType.SENADORES_PARTIDO:
                    input = `select fk_Partido_nome, count(fk_Senador_codSenador) as totalSenadores 
                            from SenadorPartido where dataSaida is NULL 
                            group by fk_Partido_nome;`;
                break;
                case RequestType.GASTO_TOTAL_POR_SENADOR:
                    input = `select nome,Round(Total,2) as Total
                            from somatorioGasto join Senador on fk_Senador_codSenador = codSenador
                            order by Total desc`
                break;
                case RequestType.GASTO_ACIMA_MEDIA:
                    input = `select nome,Total 
                            from somatorioGasto join Senador on fk_Senador_codSenador = codSenador
                            having Total > (select avg(Total) from somatorioGasto)
                            order by Total desc
                            ;`;
                break;
                case RequestType.GASTO_POR_PARTIDO:
                    input = `SELECT fk_Partido_nome, sum(Total) 
                            FROM SenadorPartido NATURAL JOIN somatorioGasto WHERE dataSaida IS NULL
                            GROUP BY fk_Partido_nome
                            ORDER BY sum(Total);`;
                break;
                case RequestType.GASTO_POR_UF:
                    input = `SELECT uf, sum(Total)
                            FROM somatorioGasto JOIN Senador ON fk_Senador_codSenador = codSenador
                            GROUP BY uf
                            ORDER BY sum(Total) desc;`
                break;
            }
            const bd = await connection();
            const [results] = await bd.query(input)
            return res.status(200).json(results);

        }catch(error:any){
            return res.status(500).json({message: error.message});
        }
    }

    static async createView(){
        try{
            const bd = await connection();
            const input = `CREATE OR REPLACE VIEW somatorioGasto AS WITH
                            gastosAuxilio AS (
                                SELECT fk_Senador_codSenador, count(*) * 5500 as gastoParcial
                                FROM AuxilioMoradia
                                WHERE recebeu = 1
                                GROUP BY fk_Senador_codSenador
                            ),
                            gastosServidores AS (
                                SELECT fk_Senador_codSenador, sum(remuneracaoBasica) as gastoParcial
                                FROM Servidor
                                GROUP BY fk_Senador_codSenador
                            ),
                            gastosPassagens AS (
                                SELECT S.fk_Senador_codSenador, (sum(P.tarifa) + sum(P.taxaEmbarque) + sum(P.taxasExtras) + sum(S.tarifa)+sum(S.taxasExtras)) as gasto 
                                FROM Passagem P JOIN Seguro S ON S.fk_Senador_codSenador=P.fk_Senador_codSenador
                                GROUP BY S.fk_Senador_codSenador
                            ),
                            gastosCEAPS AS (
                                SELECT fk_Senador_codSenador, sum(valor) as gastoParcial
                                FROM Contrata
                                GROUP BY fk_Senador_codSenador
                            ),
                            gastoTotal AS (
                                SELECT * FROM gastosAuxilio
                                UNION ALL
                                SELECT * FROM gastosServidores
                                UNION ALL
                                SELECT * FROM gastosPassagens
                                UNION ALL
                                SELECT * FROM gastosCEAPS
                            )
                            SELECT fk_Senador_codSenador, sum(gastoParcial) as Total
                            FROM gastoTotal
                            GROUP BY fk_Senador_codSenador
                            ORDER BY Total desc;
                            `;
            bd.query(input);
            
        }catch(error:any){
            console.log(error.message)
        }
    }
}

export default Controller;