# 언어셋 · Dashboard

> 원본입니다. 고치는 법과 엑셀로 뽑는 법은 `language-set/README.md`. 항목을 더하거나 바꾸거나 지우면 `language-set/db/history.md` "항목 이력"에 한 줄을 더합니다.

- 언어셋 v0.05 목록 시트에서 옮김 (2026-11-17), v0.06 반영 (2026-11-19), 한국어 · 첨부 반영 (2026-11-26, R003). 클라이언트 수정 표기 내역 반영 (2026-12-10, J204). 행 97개, 사용 87개 · 삭제 10개, 작업 기록 20261130-서보경-dashboard 5단계 반영 (2026-12-02, R004)

| Language ID | 재사용 | 상태 | 검증 상태 | 플랫폼 | Type | English | Korean | German | Portuguese | Spanish | Italian | French | 참조 시트 | 비고 | Menu | CID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LID-DAS-001 |  | 사용 | 법인 검토 완료 | T/L | title | Today’s Orders | 오늘의 오더 | Heutige Aufträge | Pedidos de Hoje | Solicitudes de Hoy | Ordini di Oggi | Commandes du jour |  | 영역 타이틀 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-002 |  | 사용 | 법인 검토 완료 | T/L | txt | Orders | 오더 | Aufträge | Pedidos | Solicitudes | Ordini | Commandes |  | 접수된 검사 주문 총합 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-014 |  | 사용 | AI 번역 | T/L | txt | Pending | 대기 중 | Ausstehend | Pendente | Pendiente | In Attesa | En attente | LID-COM-SCD-009 | 주문 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-015 |  | 사용 | AI 번역 | T/L | txt | In Progress | 진행 중 | In Bearbeitung | Em Andamento | En Curso | In Corso | En cours | LID-COM-SCD-010 | 주문 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-016 |  | 사용 | AI 번역 | T/L | txt | Completed | 완료 | Abgeschlossen | Concluído | Completado | Completato | Terminé | LID-COM-SCD-011 | 주문 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-022 | ref | 사용 | 법인 검토 완료 | T/L | title | Test Status | 검사 상태 | Teststatus | Estado do Teste | Estado de la Prueba | Stato Test | Statut du test | LID-COM-MEN-011 | 영역 타이틀 | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-023 | ref | 사용 | 법인 검토 완료 | T/L | txt | Total Batches | 총 배치 수 | Batches Gesamt | Total de Batches | Total de Batches | Totale Batch | Total des batchs |  | 전체 Batch 수 | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-024 | ref | 사용 | 법인 검토 완료 | T/L | txt | Remaining Time | 남은 시간 | Verbleibende Zeit | Tempo Restante | Tiempo Restante | Tempo Rimanente | Temps restant |  | 잔여 검사 시간 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-003 |  | 삭제 | 법인 검토 완료 | T/L | txt | Elapsed Time |  | Verstrichene Zeit | Tempo Decorrido | Tiempo Transcurrido | Tempo Trascorso | Temps écoulé |  | 같은 문구 LID-TMG-026 과 합침, 아래 ref 행 | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-026 | ref | 사용 | 법인 검토 완료 | T/L | txt | Elapsed | 경과 | Verstrichen | Decorrido | Transcurrido | Trascorso | Écoulé |  |  | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-004 |  | 삭제 | 법인 검토 완료 | T/L | txt | Estimated Total Time |  | Geschätzte Gesamtzeit | Tempo Total Estimado | Tiempo Total Estimado | Tempo Totale Stimato | Temps total estimé |  | 같은 문구 LID-TMG-027 과 합침, 아래 ref 행 | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-027 | ref | 사용 | 법인 검토 완료 | T/L | txt | Estimated Total | 예상 총 소요 시간 | Geschätzt gesamt | Total Estimado | Total Estimado | Totale Stimato | Total estimé |  |  | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-028 | ref | 사용 | 법인 검토 완료 | T/L | txt | {h} h {m} m | 00시간 00분 | {h} Std {m} Min | {h} h {m} m | {h} h {m} m | {h} h {m} m | {h} h {m} m |  | 소요 시간 (숫자·단위 붙여 씀) | Dashboard | TI-DAS / LI-DAS |
| LID-TMG-029 | ref | 삭제 | 법인 검토 완료 | T/L | txt | Processed/Total |  | Verarbeitet/Gesamt | Processado/Total | Procesado/Total | Elaborato/Totale | Traité/Total |  | Processed, Total로 분리 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-017 |  | 사용 | AI 번역 | T/L | txt | Processed | 처리 완료 | Verarbeitet | Processados | Procesados | Elaborati | Traités |  | 검사 종료 항목 수량 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-023 | ref | 사용 | 법인 검토 완료 | T/L | txt | Total | 전체 | Gesamt | Total | Total | Totale | Total |  | 검사 대상 항목 수량 | Dashboard | TI-DAS / LI-DAS |
| LID-RUN-024 | ref | 사용 | 법인 검토 완료 | T/L | txt | STAT | - | - | - | - | - | - |  | 응급 검체 개수 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-018 |  | 사용 | AI 번역 | T/L | txt | Failed | 실패 | Fehlgeschlagen | Falhou | Fallido | Non Riuscito | Échoué | LID-COM-SCD-004 | 검체 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-019 |  | 사용 | AI 번역 | T/L | txt | Not Tested | 검사 안됨 | Nicht Getestet | Não Testado | No Analizado | Non Testato | Non testé | LID-COM-SCD-006 | 검체 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-015 | ref | 사용 | 법인 검토 완료 | T/L | btn | More | 더보기 | Mehr | Mais | Más | Altro | Plus | LID-COM-BTN-018 | 더보기 버튼 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-008 |  | 사용 | 법인 검토 완료 | T/L | title | Instrument Status | 장비 상태 | Gerätestatus | Estado do Instrumento | Estado del Instrumento | Stato Strumento | État de l'instrument |  | 영역 타이틀 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-020 |  | 사용 | AI 번역 | T/L | txt | Not Initialized | 초기화 필요 | Nicht initialisiert | Não Inicializado | No Inicializado | Non Inizializzato | Non initialisé | LID-COM-SCD-012 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-021 |  | 사용 | AI 번역 | T/L | txt | Initializing | 초기화 중 | Initialisierung | Inicializando | Inicializando | Inizializzazione | Initialisation | LID-COM-SCD-013 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-022 |  | 사용 | AI 번역 | T/L | txt | Ready | 준비 완료 | Bereit | Disponivel | Listo | Pronto | Prêt | LID-COM-SCD-014 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-023 |  | 사용 | AI 번역 | T/L | txt | Running | 가동 중 | Läuft | Em Execução | En Ejecución | In Esecuzione | En cours | LID-COM-SCD-015 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-024 |  | 사용 | AI 번역 | T/L | txt | Stopping | 가동 중지 중 | Stoppt | Parando | Deteniéndose | Arresto in Corso | Arrêt en cours | LID-COM-SCD-018 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-025 |  | 사용 | AI 번역 | T/L | txt | Partial Running | 일부 가동 중 | Teilweises Laufen | Execução Parcial | Ejecución Parcial | Esecuzione Parziale | Exécution partielle | LID-COM-SCD-019 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-026 |  | 사용 | AI 번역 | T/L | txt | Paused | 일시 정지됨 | Pausiert | Em Pausa | En Pausa | In Pausa | En pause | LID-COM-SCD-016 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-037 | ref | 사용 | 법인 검토 완료 | T/L | txt | Error | 오류 | Fehler | Erro | Error | Errore | Erreur | LID-COM-SCD-020 | CURECA 구동 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-006 |  | 사용 | 법인 검토 완료 | L | btn | Initialize | 초기화 | Initialisieren | Inicializar | Inicializar | Inizializza | Initialiser |  | 장비 초기화 버튼 | Dashboard | LI-DAS |
| LID-DAS-007 |  | 사용 | 법인 검토 완료 | L | btn | Stop | 정지 | Stopp | Parar | Detener | Arresta | Arrêter |  | 구동 중단 버튼 | Dashboard | LI-DAS |
| LID-INS-018 | ref | 사용 | 법인 검토 완료 | T/L | txt | Event | 이벤트 | Ereignis | Evento | Evento | Evento | Événement |  | 이벤트 아이콘 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-005 | ref | 사용 | 법인 검토 완료 | T/L | txt | Instrument | 장비 | Instrument | Instrumento | Instrumento | Strumento | Instrument | LID-COM-MEN-016 | 연결 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-INS-007 | ref | 삭제 | 법인 검토 완료 | L | btn | Door Control | 도어 제어 | Door-Steuerung | Controlo da Door | Control de Door | Controllo Door | Contrôle de la Door |  | Door로 변경 (5-2 버튼은 LID-INS-011 Door) | Dashboard |  |
| LID-INS-011 | ref | 사용 | 법인 검토 완료 | L | btn | Door | - | - | - | - | - | - | LID-COM-TRM-015 | Door Control Popup 버튼 (Door 글자 + Door 아이콘) | Dashboard | LI-DAS |
| LID-EVT-042 | ref | 사용 | AI 번역 | T/L | txt | Open | 열림 | Offen | Aberto | Abierto | Aperto | Ouvert | LID-COM-SCD-027 | 문 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-043 | ref | 사용 | AI 번역 | T/L | txt | Closed | 닫힘 | Geschlossen | Fechado | Cerrado | Chiuso | Fermé | LID-COM-SCD-028 | 문 상태 (T-IOS만 Closed 개수 표시, POL-EQP-001) | Dashboard | TI-DAS |
| LID-IVT-005 | ref | 삭제 | 법인 검토 완료 | T/L | title | Requirements for Run Completion |  | Anforderungen für den Laufabschluss | Requisitos para Conclusão da corrida | Requisitos para Completar el Run | Requisiti per il Completamento del Run | Exigences pour terminer le run |  | Inventory Status로 변경 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-027 |  | 사용 | AI 번역 | T/L | title | Inventory Status | 재고 상태 | Bestandsstatus | Estado do Inventário | Estado del Inventario | Stato Inventario | État de l'inventaire |  | 영역 타이틀 | Dashboard | TI-DAS / LI-DAS |
| LID-RUN-031 | ref | 사용 | 법인 검토 완료 | T/L | txt | Required Qty | 필요 수량 | Erforderliche Menge | Qtd. Necessária | Cant. Requerida | Qtà Richiesta | Qté requise |  | 필요 수량 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-028 |  | 사용 | AI 번역 | T/L | txt | Insufficient | 부족 | Unzureichend | Insuficiente | Insuficiente | Insufficiente | Insuffisant | LID-COM-SCD-043 | 재고 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-029 |  | 사용 | AI 번역 | T/L | txt | Low | 부족 임박 | Niedrig | Baixo | Bajo | Basso | Faible | LID-COM-SCD-045 | 재고 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-009 |  | 사용 | AI 번역 | T/L | txt | Shown only if system running or Inbound Trolley docked. | 장비 가동 중이거나 Inbound Trolley가 장착된 경우에만 표시됩니다. | Nur angezeigt, wenn das System läuft oder der Inbound Trolley angedockt ist. | Apresentado apenas se o sistema estiver em execução ou o Inbound Trolley estiver acoplado. | Se muestra solo si el sistema está en ejecución o el Inbound Trolley está acoplado. | Visualizzato solo se il sistema è in esecuzione o l'Inbound Trolley è agganciato. | Affiché uniquement si le système fonctionne ou si l'Inbound Trolley est arrimé. |  | 재고 영역 미노출 안내 | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-010 | ref | 사용 | 법인 검토 완료 | T/L | title | Waste Bin/Bottle Status | Waste Bin/Bottle 상태 | Waste Bin/Bottle-Status | Estado do Waste Bin/Bottle | Estado del Waste Bin/Bottle | Stato Waste Bin/Bottle | État du Waste Bin/Bottle |  | 영역 타이틀 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-030 |  | 사용 | AI 번역 | T/L | txt | Full | 가득 참 | Voll | Cheio | Lleno | Pieno | Plein | LID-COM-SCD-035 | 폐기물 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-031 |  | 사용 | AI 번역 | T/L | txt | Almost Full | 만재 임박 | Fast voll | Quase Cheio | Casi Lleno | Quasi Pieno | Presque plein | LID-COM-SCD-036 | 폐기물 상태 | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-009 | ref | 사용 | 법인 검토 완료 | T/L | txt | No actions required. | 조치가 필요 없습니다. | Keine Maßnahmen erforderlich. | Nenhuma ação necessária. | No se requiere ninguna acción. | Nessuna azione richiesta. | Aucune action requise. |  | 표시 항목 없음 안내 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-010 |  | 삭제 | 법인 검토 완료 | L | alt-txt | Initialization in Progress |  | Initialisierung läuft | Inicialização em Andamento | Inicialización en Curso | Inizializzazione in Corso | Initialisation en cours |  | 초기화 Popup 메인 타이틀 | Dashboard | LI-DAS |
| LID-DAS-011 |  | 삭제 | 법인 검토 완료 | L | alt-txt | Please wait while the system is being initialized. |  | Bitte warten, während das System initialisiert wird. | Aguarde enquanto o sistema é inicializado. | Espere mientras se inicializa el sistema. | Attendere durante l'inizializzazione del sistema. | Veuillez patienter pendant l'initialisation du système. |  | 초기화 Popup 서브 타이틀 | Dashboard | LI-DAS |
| LID-DAS-012 |  | 삭제 | 법인 검토 완료 | L | alt-txt | Run(Test) is being stopped |  | Run(Test) wird gestoppt | Run(Test) está sendo interrompido | Run(Prueba) se está deteniendo | Run(Test) in fase di arresto | Le Run (Test) est en cours d'arrêt |  | 구동 중단 Popup 메인 타이틀 | Dashboard | LI-DAS |
| LID-DAS-013 |  | 삭제 | 법인 검토 완료 | L | alt-txt | System is stopping. Please wait. |  | System wird gestoppt. Bitte warten. | O sistema está a parar. Aguarde. | El sistema se está deteniendo. Espere. | Il sistema si sta arrestando. Attendere. | Le système est en cours d'arrêt. Veuillez patienter. |  | 구동 중단 Popup 서브 타이틀 | Dashboard | LI-DAS |
| LID-LOG-028 | ref | 사용 | AI 번역 | T/L | btn | Shut Down | 시스템 종료 | Herunterfahren | Encerrar | Apagar | Spegni | Éteindre | LID-COM-MEN-043 | LNB 시스템 종료 버튼 | Dashboard | TI-DAS / LI-DAS |
| LID-STN-076 | ref | 사용 | 법인 검토 완료 | T/L | txt | Admin | - | - | - | - | - | - | LID-COM-SCD-050 | LNB 권한 표시 | Dashboard | TI-DAS / LI-DAS |
| LID-STN-075 | ref | 사용 | 법인 검토 완료 | T/L | txt | User | 사용자 | Benutzer | Utilizador | Usuario | Utente | Utilisateur | LID-COM-SCD-051 | LNB 권한 표시 | Dashboard | TI-DAS / LI-DAS |
| LID-INS-016 | ref | 삭제 | 법인 검토 완료 | T/L | txt | Status | 상태 | Status | Estado | Estado | Stato | État |  | 테이블 컬럼 값 (Instrument Status 머리글을 아이콘 표기로 바꿔 뺌) | Dashboard |  |
| LID-RUN-009 | ref | 삭제 | 법인 검토 완료 | T/L | title | Door Status | 도어 상태 | Door-Status | Estado da Door | Estado de la Door | Stato Door | État de la Door. |  | Popup 영역 타이틀 (Instrument Status 머리글을 아이콘 표기로 바꿔 뺌) | Dashboard |  |
| LID-EVT-048 | ref | 사용 | 법인 검토 완료 | T/L | txt | Sample Storage | - | - | - | - | - | - | LID-COM-TRM-006 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-049 | ref | 사용 | AI 번역 | T/L | txt | Consumable Storage | - | - | - | - | - | - | LID-COM-TRM-007 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-050 | ref | 사용 | AI 번역 | T/L | txt | Sample Pre-treatment | - | - | - | - | - | - | LID-COM-TRM-008 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-051 | ref | 사용 | 법인 검토 완료 | T/L | txt | High-throughput Extraction | - | - | - | - | - | - | LID-COM-TRM-009 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-052 | ref | 사용 | 법인 검토 완료 | T/L | txt | Flexible Extraction | - | - | - | - | - | - | LID-COM-TRM-011 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-026 | ref | 사용 | 법인 검토 완료 | T/L | txt | PCR Setup | - | - | - | - | - | - | LID-COM-TRM-003 | 검사 단계명 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-032 | ref | 사용 | 법인 검토 완료 | T/L | txt | Plate Sealing | - | - | - | - | - | - | LID-COM-TRM-004 | 검사 단계명 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-053 | ref | 사용 | 법인 검토 완료 | T/L | txt | Universal PCR | - | - | - | - | - | - | LID-COM-TRM-014 | A 미번역 모듈명 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-024 | ref | 사용 | 법인 검토 완료 | T/L | txt | Sample Preparation | - | - | - | - | - | - | LID-COM-TRM-001 | 검사 단계명 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-025 | ref | 사용 | 법인 검토 완료 | T/L | txt | Nucleic Acid Extraction | - | - | - | - | - | - | LID-COM-TRM-002 | 검사 단계명 | Dashboard | TI-DAS / LI-DAS |
| LID-SPT-033 | ref | 사용 | 법인 검토 완료 | T/L | txt | PCR | - | - | - | - | - | - | LID-COM-TRM-005 | 검사 단계명 | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-054 | ref | 사용 | 법인 검토 완료 | T/L | txt | MB DWP | - | - | - | - | - | - | LID-COM-TRM-110 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-119 | ref | 사용 | 법인 검토 완료 | T/L | txt | 5X GI-B(I) MOM | - | - | - | - | - | - | LID-COM-TRM-123 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-112 | ref | 사용 | 법인 검토 완료 | T/L | txt | EM2 | - | - | - | - | - | - | LID-COM-TRM-124 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-108 | ref | 사용 | 법인 검토 완료 | T/L | txt | RNase-free Water | - | - | - | - | - | - | LID-COM-TRM-125 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-071 | ref | 사용 | 법인 검토 완료 | T/L | txt | Empty Standard Tube | - | - | - | - | - | - | LID-COM-TRM-081 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-056 | ref | 사용 | AI 번역 | T/L | txt | 300 μL Tip | - | - | - | - | - | - | LID-COM-TRM-080 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-064 | ref | 사용 | 법인 검토 완료 | T/L | txt | MB Storage | - | - | - | - | - | - | LID-COM-TRM-034 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-056 | ref | 사용 | 법인 검토 완료 | T/L | txt | Trolley | - | - | - | - | - | - | LID-COM-TRM-021 | A 미번역 유닛 | Dashboard | TI-DAS / LI-DAS |
| LID-EVT-063 | ref | 사용 | 법인 검토 완료 | T/L | txt | Buffer Cartridge Storage | - | - | - | - | - | - | LID-COM-TRM-038 | A 미번역 유닛 - 저장소 | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-067 | ref | 사용 | 법인 검토 완료 | T/L | txt | Liquid Waste Bottle | - | - | - | - | - | - | LID-COM-TRM-046 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-066 | ref | 사용 | 법인 검토 완료 | T/L | txt | Waste Bin | - | - | - | - | - | - | LID-COM-TRM-045 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-059 | ref | 사용 | 법인 검토 완료 | T/L | txt | BB Tub | - | - | - | - | - | - | LID-COM-TRM-116 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-060 | ref | 사용 | 법인 검토 완료 | T/L | txt | WB1 Tub | - | - | - | - | - | - | LID-COM-TRM-117 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-061 | ref | 사용 | 법인 검토 완료 | T/L | txt | WB2 Tub | - | - | - | - | - | - | LID-COM-TRM-118 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-062 | ref | 사용 | 법인 검토 완료 | T/L | txt | WB3 Tub | - | - | - | - | - | - | LID-COM-TRM-119 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-063 | ref | 사용 | 법인 검토 완료 | T/L | txt | EB Tub | - | - | - | - | - | - | LID-COM-TRM-120 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-120 | ref | 사용 | 법인 검토 완료 | T/L | txt | Cold Storage | - | - | - | - | - | - | LID-COM-TRM-043 | 화면 표기 글자 (공통 참조) | Dashboard | TI-DAS / LI-DAS |
| LID-IVT-122 | ref | 사용 | AI 번역 | T/L | txt | DWP Waste Bin | - | - | - | - | - | - |  | Unit 이름 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-044 |  | 사용 | AI 번역 | L | alt-txt | Initialization in Progress |  | Initialisierung läuft | Inicialização em Andamento | Inicialización en Curso | Inizializzazione in Corso | Initialisation en cours |  | 초기화 진행 Popup (케이스 Case 2-1) | Dashboard | LI-DAS |
| LID-DAS-045 |  | 사용 | AI 번역 | L | alt-txt | Please wait while the system is being initialized. |  | Bitte warten, während das System initialisiert wird. | Aguarde enquanto o sistema é inicializado. | Espere mientras se inicializa el sistema. | Attendere durante l'inizializzazione del sistema. | Veuillez patienter pendant l'initialisation du système. |  | 초기화 진행 Popup (케이스 Case 2-1) | Dashboard | LI-DAS |
| LID-DAS-046 |  | 사용 | AI 번역 | L | alt-txt | Run(Test) Is Being Stopped |  | Run(Test) wird gestoppt | Run(Test) está sendo interrompido | Run(Prueba) se está deteniendo | Run(Test) in fase di arresto | Le Run (Test) est en cours d'arrêt |  | Stop 진행 Popup (케이스 Case 2-2) | Dashboard | LI-DAS |
| LID-DAS-047 |  | 사용 | AI 번역 | L | alt-txt | System is stopping. Please wait. |  | System wird gestoppt. Bitte warten. | O sistema está a parar. Aguarde. | El sistema se está deteniendo. Espere. | Il sistema si sta arrestando. Attendere. | Le système est en cours d'arrêt. Veuillez patienter. |  | Stop 진행 Popup (케이스 Case 2-2) | Dashboard | LI-DAS |
| LID-DAS-048 |  | 사용 | 법인 검토 완료 | T/L | txt | GI-B(I) PC | - | - | - | - | - | - | LID-COM-TRM-126 | 품목 이름 (Inventory Status) | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-049 |  | 사용 | 법인 검토 완료 | T/L | txt | rxns | - | - | - | - | - | - | LID-COM-TRM-173 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-038 |  | 사용 | 법인 검토 완료 | T/L | txt | DWPs | - | - | - | - | - | - | LID-COM-TRM-163 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-039 |  | 사용 | 법인 검토 완료 | T/L | txt | sets | - | - | - | - | - | - | LID-COM-TRM-167 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-040 |  | 사용 | 법인 검토 완료 | T/L | txt | ea | - | - | - | - | - | - | LID-COM-TRM-174 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-041 |  | 사용 | 법인 검토 완료 | T/L | txt | racks | - | - | - | - | - | - | LID-COM-TRM-161 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-042 |  | 사용 | 법인 검토 완료 | T/L | txt | rack | - | - | - | - | - | - | LID-COM-TRM-160 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |
| LID-DAS-043 |  | 사용 | 법인 검토 완료 | T/L | txt | set | - | - | - | - | - | - | LID-COM-TRM-166 | 수량 단위 | Dashboard | TI-DAS / LI-DAS |

## 변경 이력

| 날짜 | 바뀐 것 | 근거 |
| --- | --- | --- |
| 2026-11-17 | 언어셋 v0.05 엑셀 목록 시트에서 옮겨 원본으로 만듦 | 사용자 요청 (서보경) |
| 2026-11-19 | 언어셋 v0.06 반영 (`db/history.md` 항목 이력 v0.06 줄) | 언어셋 v0.06 (하승현), 사용자 요청 (서보경) |
| 2026-11-26 | 언어셋 첨부 반영: 한국어 34칸 채움(그중 공통 글자로 15칸, 재사용 줄에 원래 줄 글자로 1칸) (`db/history.md` 항목 이력 2026-11-26 줄) | 언어셋 첨부 파일 (하승현, R002), 사용자 요청 R003 (하승현) |
| 2026-12-02 | 작업 기록 20261130-서보경-dashboard 5단계 언어셋 반영: ref 재사용 추가 32 (INS-007 되살림 포함), 추가 12 (LID-DAS-032 ~ LID-DAS-043), 삭제 2 (ref LID-INS-011 · LID-EVT-043), 표기 2 (LID-DAS-009 · ref LID-IVT-009 문장 끝 마침표) | 작업 기록 20261130-서보경-dashboard (서보경, R004) |
| 2026-12-11 | 번호 바꿈 6 (LID-DAS-032 ~ 037 → LID-DAS-044 ~ 049, Dashboard (All)과 번호 겹침) (`db/history.md` 항목 이력 2026-12-11 줄) | 사용자 요청 R027 Q1 (서보경) |
