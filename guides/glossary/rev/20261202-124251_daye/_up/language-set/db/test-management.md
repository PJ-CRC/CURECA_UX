# 언어셋 · Test Management

> 원본입니다. 고치는 법과 엑셀로 뽑는 법은 `language-set/README.md`. 항목을 더하거나 바꾸거나 지우면 `language-set/db/history.md` "항목 이력"에 한 줄을 더합니다.

- 언어셋 v0.05 목록 시트에서 옮김 (2026-11-17), v0.06 반영 (2026-11-19), 한국어 · 첨부 반영 (2026-11-26, R003). 행 70개, 사용 64개 · 삭제 6개

| Language ID | 재사용 | 상태 | 검증 상태 | 플랫폼 | Type | English | Korean | German | Portuguese | Spanish | Italian | French | 참조 시트 | 비고 | Menu | CID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LID-TMG-001 |  | 사용 | 법인 검토 완료 | T/L | title | Test Order | 검사 오더 | Testauftrag | Pedido de Teste | Orden de Prueba | Ordine Test | Demande de test | LID-COM-MEN-010 | LNB 서브메뉴 / 탭 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-022 |  | 사용 | 법인 검토 완료 | T/L | title | Test Status | 검사 상태 | Teststatus | Estado do Teste | Estado de la Prueba | Stato Test | Statut du test | LID-COM-MEN-011 | LNB 서브메뉴 / 탭 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-RUN-033 | ref | 사용 | AI 번역 | T/L | btn | Refresh | 새로고침 | Aktualisieren | Atualizar | Actualizar | Aggiorna | Actualiser | LID-COM-BTN-005 | 새로고침 버튼 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-RUN-019 | ref | 사용 | 법인 검토 완료 | T/L | txt | Sample ID | 검체 ID | Proben-ID | ID da Amostra | ID de Muestra | ID Campione | ID échantillon |  | 필터 레이블 / 플레이스홀더 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-RUN-023 | ref | 사용 | 법인 검토 완료 | T/L | txt | Product | 제품 | Test | Teste | Producto | Prodotto | Test |  | 필터 레이블 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-EVT-003 | ref | 사용 | 법인 검토 완료 | T/L | txt | All | 전체 | Alle | Todos | Todos | Tutti | Tous |  | 옵션 선택 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-STN-023 | ref | 사용 | 법인 검토 완료 | T/L | txt | Sample Type | 검체 유형 | Probentyp | Tipo de Amostra | Tipo de Muestra | Tipo di Campione | Type d'échantillon |  | 필터 레이블 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-007 |  | 사용 | 법인 검토 완료 | T/L | txt | Status | 상태 | Status | Estado | Estado | Stato | État |  | 필터 레이블 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-002 |  | 사용 | 법인 검토 완료 | T/L | txt | Date | 날짜 | Datum | Data | Fecha | Data | Date |  | 필터 레이블 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-RUN-020 | ref | 사용 | 법인 검토 완료 | T/L | txt | Order Date | 오더 날짜 | Bestelldatum | Data do Pedido | Fecha de Solicitud | Data Ordine | Date de commande |  | 일자 옵션 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-003 |  | 사용 | 법인 검토 완료 | T/L | txt | Canceled Date | 취소 일자 | Stornierungsdatum | Data de Cancelamento | Fecha de Cancelación | Data di Annullamento | Date d'annulation |  | 일자 옵션 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-004 |  | 사용 | 법인 검토 완료 | T/L | txt | Start Date/Time | 시작 일시 | Startdatum/-zeit | Data/Hora de Início | Fecha/Hora de Inicio | Data/Ora di Inizio | Date/heure de début |  | 일자 옵션 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-005 |  | 사용 | 법인 검토 완료 | T/L | txt | End Date/Time | 종료 일시 | Enddatum/-zeit | Data/Hora de Término | Fecha/Hora de Fin | Data/Ora di Fine | Date/heure de fin |  | 일자 옵션 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-006 |  | 사용 | 법인 검토 완료 | T/L | txt | Canceled | 취소됨 | Storniert | Cancelado | Cancelado | Annullato | Annulé |  | 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-008 |  | 삭제 | 법인 검토 완료 | T/L | txt | All Products |  | Alle Produkte | Todos os Produtos | Todos los Productos | Tutti i Prodotti | Tous les produits |  | All로 통일 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-009 |  | 삭제 | 법인 검토 완료 | T/L | txt | All Sample Types |  | Alle Probentypen | Todos os Tipos de Amostra | Todos los Tipos de Muestra | Tutti i Tipi di Campione | Tous les types d'échantillon |  | All로 통일 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-EVT-019 | ref | 삭제 | 법인 검토 완료 | T/L | txt | All Status |  | Alle Status | Todos os Estados | Todos los Estados | Tutti gli Stati | Tous les statuts |  | All로 통일 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-STN-006 | ref | 사용 | 법인 검토 완료 | L | txt | Items | 항목 | Einträge | Itens | Elementos | Elementi | Éléments |  | 목록 총 개수 | Test Management | LI-TMG-01 |
| LID-EVT-044 | ref | 사용 | AI 번역 | T | txt | {N} of {M} Items |  | {N} von {M} Einträgen | {N} de {M} Itens | {N} de {M} Elementos | {N} di {M} Elementi | {N} sur {M} éléments |  | 목록 총 개수 | Test Management | TI-TMG-01 |
| LID-RUN-017 | ref | 사용 | 법인 검토 완료 | T/L | txt | Total Samples | 총 검체 수 | Proben Gesamt | Total de Amostras | Total de Muestras | Totale Campioni | Total échantillons |  | 전체 검체 개수 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-RUN-024 | ref | 사용 | 법인 검토 완료 | T/L | txt | STAT | - | - | - | - | - | - |  | 응급 검체 개수 / 테이블 컬럼 값 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-010 |  | 사용 | 법인 검토 완료 | T/L | txt | Total Products | 총 제품 수 | Produkte Gesamt | Total de Produtos | Total de Productos | Totale Prodotti | Total produits |  | 전체 검사 항목 개수 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-011 |  | 사용 | 법인 검토 완료 | T/L | txt | Canceled Only | 취소 건만 | Nur Storniert | Somente Cancelados | Solo Cancelados | Solo Annullati | Annulés uniquement |  | 필터 기능(체크박스) | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-RUN-022 | ref | 사용 | 법인 검토 완료 | T/L | txt | STAT Only | STAT만 | Nur STAT | Somente STAT | Solo STAT | Solo STAT | STAT uniquement |  | 필터 기능(체크박스) | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-EVT-022 | ref | 사용 | 법인 검토 완료 | T/L | btn | Reset | 초기화 | Zurücksetzen | Redefinir | Restablecer | Reimposta | Réinitialiser | LID-COM-BTN-001 | 초기화 버튼 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-STN-016 | ref | 사용 | 법인 검토 완료 | T/L | btn | Search | 검색 | Suchen | Pesquisar | Buscar | Cerca | Rechercher | LID-COM-BTN-002 | 검색 버튼 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-EVT-023 | ref | 사용 | AI 번역 | T/L | btn | Export | 내보내기 | Exportieren | Exportar | Exportar | Esporta | Exporter | LID-COM-BTN-003 | 내보내기 버튼 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-035 |  | 사용 | AI 번역 | T/L | btn | Import | 가져오기 | Importieren | Importar | Importar | Importa | Importer | LID-COM-BTN-004 | 가져오기 버튼 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-040 |  | 사용 | AI 번역 | T | btn | Resend |  | Erneut senden | Reenviar | Reenviar | Reinvia | Renvoyer | LID-COM-BTN-019 | LIS 결과 재전송 버튼 | Test Management | TI-TMG-01 |
| LID-TMG-041 |  | 사용 | AI 번역 | T | txt | Send Results (LIS) |  | Ergebnisse senden (LIS) | Enviar Resultados (LIS) | Enviar Resultados (LIS) | Invia Risultati (LIS) | Envoyer les résultats (LIS) |  | Test Order 표 컬럼 (LIS 전송 결과) | Test Management | TI-TMG-01 |
| LID-TMG-042 |  | 사용 | AI 번역 | T | txt | Success |  | Erfolgreich | Sucesso | Exitoso | Riuscito | Réussi | LID-COM-SCD-054 | LIS 전송 상태 | Test Management | TI-TMG-01 |
| LID-TMG-036 |  | 사용 | AI 번역 | T/L | txt | Ordered | 접수됨 | Bestellt | Solicitado | Solicitado | Ordinato | Commandé | LID-COM-SCD-001 | 검체 상태 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-037 |  | 사용 | AI 번역 | T/L | txt | Ready | 준비됨 | Bereit | Pronto | Listo | Pronto | Prêt | LID-COM-SCD-002 | 검체 상태 | Test Management | TI-TMG-01 / LI-TMG-01 |
| LID-TMG-038 |  | 사용 | AI 번역 | T/L | txt | Running | 검사 중 | Läuft | Em Execução | En Ejecución | In Esecuzione | En cours | LID-COM-SCD-003 | 검체 상태 / 단계별 진행 상태 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-039 |  | 사용 | AI 번역 | T/L | txt | Completed | 완료됨 | Abgeschlossen | Concluído | Completado | Completato | Terminé | LID-COM-SCD-005 | 검체 상태 / 검사 결과 수량 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-DAS-018 | ref | 사용 | AI 번역 | T/L | txt | Failed | 실패 | Fehlgeschlagen | Falhou | Fallido | Non Riuscito | Échoué | LID-COM-SCD-004 | 검체 상태 / 검사 결과 수량 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-DAS-019 | ref | 사용 | AI 번역 | T/L | txt | Not Tested | 검사 안됨 | Nicht Getestet | Não Testado | No Analizado | Non Testato | Non testé | LID-COM-SCD-006 | 검체 상태 / 검사 결과 수량 | Test Management | TI-TMG-01 / LI-TMG-01 / TI-TMG-02 / LI-TMG-02 |
| LID-TMG-012 |  | 사용 | 법인 검토 완료 | T/L | title | Select Import Source | 가져오기 소스 선택 | Importquelle auswählen | Selecionar Origem de Importação | Seleccionar Origen de Importación | Seleziona Origine Importazione | Sélectionner la source d'importation |  | Import Popup 타이틀 | Test Management | LI-TMG-01 |
| LID-TMG-013 |  | 사용 | 법인 검토 완료 | T/L | title | Choose where you want to load your file from | 파일을 불러올 위치를 선택하십시오. | Wählen Sie, von wo die Datei geladen werden soll | Escolha onde deseja carregar o arquivo | Seleccione desde dónde desea cargar el archivo | Scegli da dove caricare il file | Choisissez d'où charger votre fichier |  | Import Popup 서브 타이틀 | Test Management | LI-TMG-01 |
| LID-TMG-014 |  | 사용 | 법인 검토 완료 | T/L | title | USB Drive | USB 드라이브 | USB-Laufwerk | Unidade USB | Unidad USB | Unità USB | Clé USB |  | USB Drive 옵션 | Test Management | LI-TMG-01 |
| LID-TMG-015 |  | 사용 | 법인 검토 완료 | T/L | txt | Imports from the connected USB drive | 연결된 USB 드라이브에서 가져옵니다. | Importiert vom verbundenen USB-Laufwerk | Importa da unidade USB ligada | Importa desde la unidad USB conectada | Importa dall'unità USB collegata | Importe depuis la clé USB connectée |  | Import > USB Drive 설명 | Test Management | LI-TMG-01 |
| LID-TMG-016 |  | 사용 | 법인 검토 완료 | T/L | title | Configured Drive | 설정된 드라이브 | Konfiguriertes Laufwerk | Unidade Configurada | Unidad Configurada | Unità Configurata | Lecteur configuré |  | Configured Drive 옵션 | Test Management | LI-TMG-01 |
| LID-TMG-017 |  | 사용 | 법인 검토 완료 | T/L | txt | Imports from the path set in System Settings | 시스템 설정에 지정된 경로에서 가져옵니다. | Importiert vom in den Systemeinstellungen festgelegten Pfad | Importa do caminho definido nas Configurações do Sistema | Importa desde la ruta definida en Configuración del Sistema | Importa dal percorso impostato in Impostazioni di Sistema | Importe depuis le chemin défini dans les paramètres système |  | Import > Configured Drive 설명 | Test Management | LI-TMG-01 |
| LID-TMG-018 |  | 사용 | 법인 검토 완료 | T/L | title | Select Export Destination | 내보내기 위치 선택 | Exportziel auswählen | Selecionar Destino de Exportação | Seleccionar Destino de Exportación | Seleziona Destinazione Esportazione | Sélectionner la destination d'exportation |  | Export Popup 타이틀 | Test Management | LI-TMG-01 |
| LID-TMG-019 |  | 사용 | 법인 검토 완료 | T/L | title | Choose where you want to save your file | 파일을 저장할 위치를 선택하십시오. | Wählen Sie, wo die Datei gespeichert werden soll | Escolha onde deseja salvar o arquivo | Seleccione dónde desea guardar el archivo | Scegli dove salvare il file | Choisissez où enregistrer votre fichier |  | Export Popup 서브 타이틀 | Test Management | LI-TMG-01 |
| LID-TMG-020 |  | 사용 | 법인 검토 완료 | T/L | txt | Saves to the connected USB drive | 연결된 USB 드라이브에 저장합니다. | Speichert auf dem verbundenen USB-Laufwerk | Salvo na unidade USB ligada | Guarda en la unidad USB conectada | Salva sull'unità USB collegata | Enregistre sur la clé USB connectée |  | Export > USB Drive 설명 | Test Management | LI-TMG-01 |
| LID-TMG-021 |  | 사용 | 법인 검토 완료 | T/L | txt | Saves to the path set in System Settings | 시스템 설정에 지정된 경로에 저장합니다. | Speichert am in den Systemeinstellungen festgelegten Pfad | Salvo no caminho definido nas Configurações do Sistema | Guarda en la ruta definida en Configuración del Sistema | Salva nel percorso impostato in Impostazioni di Sistema | Enregistre dans le chemin défini dans les paramètres système |  | Export > Configured Drive 설명 | Test Management | LI-TMG-01 |
| LID-TMG-023 |  | 사용 | 법인 검토 완료 | T/L | txt | Total Batches | 총 배치 수 | Batches Gesamt | Total de Batches | Total de Batches | Totale Batch | Total des batchs |  | 목록 총 Batch 개수 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-024 |  | 사용 | 법인 검토 완료 | T/L | txt | Remaining Time | 남은 시간 | Verbleibende Zeit | Tempo Restante | Tiempo Restante | Tempo Rimanente | Temps restant |  | 전체 Batch 기준 잔여 검사 시간 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-025 |  | 사용 | 법인 검토 완료 | T/L | txt | Remaining | 남음 | Verbleibend | Restante | Restante | Rimanente | Restant |  | Batch별 잔여 검사 시간 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-026 |  | 사용 | 법인 검토 완료 | T/L | txt | Elapsed | 경과 | Verstrichen | Decorrido | Transcurrido | Trascorso | Écoulé |  | 누적 검사 시간 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-027 |  | 사용 | 법인 검토 완료 | T/L | txt | Estimated Total | 예상 총 소요 시간 | Geschätzt gesamt | Total Estimado | Total Estimado | Totale Stimato | Total estimé |  | 총 예상 소요 시간 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-028 |  | 사용 | 법인 검토 완료 | T/L | txt | 00h 00m | 00시간 00분 | 00Std 00Min | 00h 00m | 00h 00m | 00h 00m | 00h 00m |  | 소요 시간 (숫자·단위 붙여 씀) | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-029 |  | 삭제 | 법인 검토 완료 | T/L | txt | Processed/Total |  | Verarbeitet/Gesamt | Processado/Total | Procesado/Total | Elaborato/Totale | Traité/Total |  | Processed, Total로 분리 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-DAS-017 | ref | 사용 | AI 번역 | T/L | txt | Processed |  | Verarbeitet | Processados | Procesados | Elaborati | Traités |  | 검사 종료 항목 수량 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-023 | ref | 사용 | AI 번역 | T/L | txt | Total | 전체 | Gesamt | Total | Total | Totale | Total |  | 검사 대상 항목 수량 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-030 |  | 사용 | 법인 검토 완료 | T/L | txt | Batch List | Batch 목록 | Batch-Liste | Lista de Batches | Lista de Batches | Elenco Batch | Liste des batchs |  | 영역 타이틀 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-031 |  | 사용 | 법인 검토 완료 | T/L | txt | Batch | - | - | - | - | - | - |  | 검사 수행 단위 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-TMG-032 |  | 삭제 | 법인 검토 완료 | T/L | txt | Start | 시작 | Start | Início | Inicio | Inizio | Début |  | 일자 정보 | Test Management |  |
| LID-TMG-033 |  | 삭제 | 법인 검토 완료 | T/L | txt | End | 종료 | Ende | Fim | Fin | Fine | Fin |  | 일자 정보 | Test Management |  |
| LID-TMG-034 |  | 사용 | 법인 검토 완료 | T/L | txt | There are no tests in progress. | 진행 중인 검사가 없습니다. | Es sind keine Tests in Bearbeitung. | Não há testes em andamento. | No hay pruebas en curso. | Nessun test in corso. | Aucun test en cours. |  | 안내 문구 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-DAS-022 | ref | 사용 | AI 번역 | T/L | txt | Ready | 준비 완료 | Bereit | Disponivel | Listo | Pronto | Prêt | LID-COM-SCD-014 | CURECA 구동 상태 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-DAS-020 | ref | 사용 | AI 번역 | T/L | txt | Not Initialized | 초기화 필요 | Nicht initialisiert | Não Inicializado | No Inicializado | Non Inizializzato | Non initialisé | LID-COM-SCD-012 | CURECA 구동 상태 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-003 | ref | 사용 | 법인 검토 완료 | T/L | txt | Progress | 진행률 | Fortschritt | Progresso | Progreso | Avanzamento | Progression |  | 테이블 컬럼 값 / 탭 명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-024 | ref | 사용 | 법인 검토 완료 | T/L | txt | Sample Preparation | - | - | - | - | - | - | LID-COM-TRM-001 | 검사 단계명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-025 | ref | 사용 | 법인 검토 완료 | T/L | txt | Nucleic Acid Extraction | - | - | - | - | - | - | LID-COM-TRM-002 | 검사 단계명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-026 | ref | 사용 | 법인 검토 완료 | T/L | txt | PCR Setup | - | - | - | - | - | - | LID-COM-TRM-003 | 검사 단계명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-032 | ref | 사용 | 법인 검토 완료 | T/L | txt | Plate Sealing | - | - | - | - | - | - | LID-COM-TRM-004 | 검사 단계명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-SPT-033 | ref | 사용 | 법인 검토 완료 | T/L | txt | PCR | - | - | - | - | - | - | LID-COM-TRM-005 | 검사 단계명 | Test Management | TI-TMG-02 / LI-TMG-02 |
| LID-DAS-023 | ref | 사용 | AI 번역 | T/L | txt | Running | 가동 중 | Läuft | Em Execução | En Ejecución | In Esecuzione | En cours | LID-COM-SCD-015 | CURECA 구동 상태 | Test Management | TI-TMG-02 / LI-TMG-02 |

## 변경 이력

| 날짜 | 바뀐 것 | 근거 |
| --- | --- | --- |
| 2026-11-17 | 언어셋 v0.05 엑셀 목록 시트에서 옮겨 원본으로 만듦 | 사용자 요청 (서보경) |
| 2026-11-19 | 언어셋 v0.06 반영 (`db/history.md` 항목 이력 v0.06 줄) | 언어셋 v0.06 (하승현), 사용자 요청 (서보경) |
| 2026-11-26 | 언어셋 첨부 반영: 한국어 54칸 채움(그중 공통 글자로 9칸), 번역 수정 1칸 (`db/history.md` 항목 이력 2026-11-26 줄) | 언어셋 첨부 파일 (하승현, R002), 사용자 요청 R003 (하승현) |
| 2026-12-02 | 화면설계 5단계 반영: 재사용 줄 7개(LID-SPT-003 · 024 · 025 · 026 · 032 · 033 · LID-DAS-023), CID 추가 2줄(LID-TMG-004 · 005), 삭제 2줄(LID-TMG-032 · 033), ID 변경 1줄(LID-TMG-028) (`db/history.md` 항목 이력 2026-12-02 줄) | 작업 기록 20261201-서보경-test-status, Workbench R008 (정다예) |
