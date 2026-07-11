insert into public.games (slug, title, description, mastery_score) values
('administrations', 'Cartographie des administrations publiques', 'Classez les organismes entre APUC, APUL et ASSO.', 5),
('chronology', 'La chronologie des finances publiques', 'Replacez les grandes étapes françaises sur la frise.', 7),
('budget-principles', 'Les cinq principes budgétaires', 'Associez chaque affirmation au bon principe budgétaire.', 9)
on conflict (slug) do update set title = excluded.title, description = excluded.description, mastery_score = excluded.mastery_score;

insert into public.users (email, first_name, last_name, role) values
('formateur@demo.fr', 'Camille', 'Martin', 'trainer')
on conflict (email) do update set role = 'trainer';

insert into public.word_cloud_sessions (prompt, is_active)
select 'Quel mot associez-vous aux finances publiques ?', false
where not exists (select 1 from public.word_cloud_sessions);

with game as (select id from public.games where slug = 'administrations')
insert into public.game_items (game_id, item_key, title, content, correct_answer, explanation, difficulty, metadata)
select game.id, item_key, title, 'Classez : ' || title, correct_answer, explanation, difficulty, metadata::jsonb
from game, (values
('ministere-economie','Ministère de l''Economie','APUC','Les administrations publiques centrales regroupent l''Etat et des organismes nationaux.','intermediaire','{}'),
('etat','Etat','APUC','L''Etat relève des administrations publiques centrales.','facile','{}'),
('cnrs','CNRS','APUC','Le CNRS est un organisme national de recherche.','facile','{}'),
('cea','CEA','APUC','Le CEA est un organisme national de recherche.','facile','{}'),
('universite-publique','Université publique','APUC','Les établissements d''enseignement supérieur relèvent des APUC.','facile','{}'),
('musee-national','Musée national','APUC','Certains établissements culturels nationaux relèvent des APUC.','facile','{}'),
('region','Région','APUL','Les régions relèvent des administrations publiques locales.','facile','{}'),
('departement','Département','APUL','Les départements relèvent des administrations publiques locales.','facile','{}'),
('commune','Commune','APUL','Les communes relèvent des administrations publiques locales.','facile','{}'),
('chambre-commerce','Chambre de commerce et d''industrie','APUL','Les organismes consulaires relèvent des APUL.','intermediaire','{}'),
('lycee-public','Lycée public','APUL','Les lycées publics relèvent des administrations publiques locales.','facile','{}'),
('college-public','Collège public','APUL','Les collèges publics relèvent des administrations publiques locales.','facile','{}'),
('cpam','Caisse primaire d''assurance maladie','ASSO','Les caisses de sécurité sociale relèvent des ASSO.','facile','{}'),
('regime-general','Régime général de la sécurité sociale','ASSO','Le régime général relève des administrations de sécurité sociale.','facile','{}'),
('hopital-public','Hôpital public','ASSO','Les hôpitaux publics sont rattachés aux ASSO.','intermediaire','{}')
) as v(item_key,title,correct_answer,explanation,difficulty,metadata)
on conflict (game_id, item_key) do nothing;

with game as (select id from public.games where slug = 'chronology')
insert into public.game_items (game_id, item_key, title, content, correct_answer, explanation, difficulty, metadata)
select game.id, item_key, title, title, decade, explanation, 'intermediaire', jsonb_build_object('year', year, 'decade', decade, 'expectedOrder', expected_order)
from game, (values
('ordonnance-1959','Ordonnance de 1959',1959,'1950',1,'Budget largement piloté par l''exécutif ; pouvoir du Parlement réduit.'),
('maastricht-1992','Traité de Maastricht et Pacte de stabilité',1992,'1990',2,'Déficit public inférieur à 3 % du PIB et dette publique inférieure à 60 % du PIB.'),
('lolf-2001','LOLF',2001,'2000',3,'Transparence, contrôle parlementaire, performance et comptabilité publique.'),
('autonomie-2003','Autonomie financière des collectivités territoriales',2003,'2000',4,'Introduction de l''article 72-2 dans la Constitution.'),
('gbcp-2012','Décret GBCP',2012,'2010',5,'Organisation de la chaîne de dépense et de la gestion budgétaire et comptable publique.'),
('contractualisation-2018','Contractualisation Etat-collectivités',2018,'2010',6,'Encadrement des dépenses de fonctionnement des grandes collectivités.'),
('revision-gbcp-2018','Révision du décret GBCP',2018,'2010',7,'Allègement de certains contrôles et chaîne de dépense plus intégrée.')
) as v(item_key,title,year,decade,expected_order,explanation)
on conflict (game_id, item_key) do nothing;

with game as (select id from public.games where slug = 'budget-principles')
insert into public.game_items (game_id, item_key, title, content, correct_answer, explanation, difficulty, metadata)
select game.id, item_key, title, title, correct_answer, explanation, 'facile', jsonb_build_object('principle', correct_answer)
from game, (values
('unite-document','Toutes les recettes et dépenses sont présentées dans un document unique','unité','Le principe d''unité concentre l''autorisation budgétaire dans un document lisible.'),
('unite-controle','Faciliter le contrôle du Parlement','unité','L''unité facilite la vision d''ensemble et le contrôle parlementaire.'),
('unite-autorisation','Toutes les recettes et toutes les dépenses doivent être autorisées par le budget','unité','Cette autorisation globale renvoie au document budgétaire unique.'),
('unite-lecture','Rendre la lecture du budget plus directe','unité','Un document unique améliore la lisibilité budgétaire.'),
('universalite-non-contraction','Une dépense de 100 et une recette de 20 sont présentées séparément','universalité','La règle de non-contraction interdit de masquer les flux derrière un solde.'),
('universalite-non-affectation','Les recettes ne sont pas affectées à des dépenses particulières','universalité','La non-affectation est une composante du principe d''universalité.'),
('universalite-fonds-concours','Les fonds de concours constituent une exception','universalité','Les fonds de concours dérogent à la non-affectation.'),
('universalite-budget-annexe','Les budgets annexes font partie des exceptions possibles','universalité','Ils peuvent organiser une affectation encadrée.'),
('specialite-missions','Les crédits sont regroupés par missions et programmes','spécialité','La spécialité encadre l''usage des crédits par destination.'),
('specialite-categorie','Un crédit ne peut être utilisé pour une autre catégorie de dépenses','spécialité','Les crédits sont affectés à une catégorie déterminée.'),
('specialite-programme','La destination des crédits est précisée par programme','spécialité','Le programme est l''unité de spécialisation des crédits.'),
('specialite-affectation','Les autorisations de dépense sont données pour des objets déterminés','spécialité','La dépense doit respecter l''objet autorisé.'),
('annualite-annee-civile','Le budget est voté pour une année civile','annualité','Les prévisions et autorisations sont annuelles.'),
('annualite-recettes','Les autorisations de percevoir les recettes sont renouvelées chaque année','annualité','La perception des recettes repose sur une autorisation annuelle.'),
('annualite-automne','La loi de finances de l''année suivante est votée chaque automne','annualité','Le cycle budgétaire prépare l''exercice suivant.'),
('annualite-validite','Les crédits ont en principe une validité limitée à l''exercice','annualité','Le principe limite la portée temporelle des crédits.'),
('sincerite-exactitude','Les informations financières doivent être exactes et cohérentes','sincérité','La sincérité impose une information exhaustive, cohérente et exacte.'),
('sincerite-lolf','La LOLF consacre une exigence de transparence des prévisions','sincérité','La sincérité est consacrée par la LOLF.'),
('sincerite-previsionnel','La loi de finances conserve un caractère prévisionnel','sincérité','La sincérité s''apprécie au regard de la nature prévisionnelle du budget.'),
('sincerite-transparence','La transparence de la gestion publique est renforcée','sincérité','La sincérité vise une information financière fiable et transparente.'),
('universalite-comptes-speciaux','Les comptes spéciaux peuvent déroger à la non-affectation','universalité','Ils font partie des exceptions encadrées.'),
('specialite-responsabilite','Les gestionnaires répondent de l''emploi des crédits d''un programme','spécialité','La spécialité rattache les moyens à des finalités identifiées.')
) as v(item_key,title,correct_answer,explanation)
on conflict (game_id, item_key) do nothing;
