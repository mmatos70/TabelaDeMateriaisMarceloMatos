using aulas from '../db/schema';

service AulasBTP {

    entity Cadastro as projection on aulas.Cadastro;

    function filtroMateriais(quantidade: Integer) returns array of Cadastro;
}