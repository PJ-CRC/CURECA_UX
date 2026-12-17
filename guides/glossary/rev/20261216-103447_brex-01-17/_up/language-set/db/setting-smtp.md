# 언어셋 · SMTP Setting

> 원본입니다. 고치는 법과 엑셀로 뽑는 법은 `language-set/README.md`. 항목을 더하거나 바꾸거나 지우면 `language-set/db/history.md` "항목 이력"에 한 줄을 더합니다.

- 언어셋 v0.05 목록 시트에서 옮김 (2026-11-17), v0.06 반영 (2026-11-19), 한국어 · 첨부 반영 (2026-11-26, R003). 행 20개, 사용 20개 · 삭제 0개

| Language ID | 재사용 | 상태 | 검증 상태 | 플랫폼 | Type | English | Korean | German | Portuguese | Spanish | Italian | French | 참조 시트 | 비고 | Menu | CID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LID-STN-303 |  | 사용 | AI 번역 | T | title | SMTP Setting | SMTP 설정 | SMTP-Einstellungen | Configuração SMTP | Configuración SMTP | Impostazioni SMTP | Paramètres SMTP | LID-COM-MEN-030 | 화면 타이틀 / LNB 메뉴명 새 메뉴 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-304 |  | 사용 | AI 번역 | T | txt | Use SMTP Feature | SMTP 기능 사용 | SMTP-Funktion verwenden | Utilizar Função SMTP | Usar Función SMTP | Usa Funzione SMTP | Utiliser la fonction SMTP |  | SMTP 사용 여부 레이블 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-INS-046 | ref | 사용 | AI 번역 | T | txt | Enable | 활성화 | Aktivieren | Ativar | Habilitar | Abilita | Activer |  | 스위치·라디오 옵션 값 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-INS-047 | ref | 사용 | AI 번역 | T | txt | Disable | 비활성화 | Deaktivieren | Desativar | Deshabilitar | Disabilita | Désactiver |  | 라디오 옵션 값 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-305 |  | 사용 | AI 번역 | T | title | SMTP Server | SMTP 서버 | SMTP-Server | Servidor SMTP | Servidor SMTP | Server SMTP | Serveur SMTP |  | 영역 타이틀 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-306 |  | 사용 | AI 번역 | T | txt | Server | 서버 | Server | Servidor | Servidor | Server | Serveur |  | 필드 레이블 (SMTP Server 영역 안 서버 주소 칸) | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-307 |  | 사용 | AI 번역 | T | txt | Port Number | 포트 번호 | Portnummer | Número da Porta | Número de Puerto | Numero Porta | Numéro de port |  | 필드 레이블 LIS Setting Port와 다름 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-308 |  | 사용 | AI 번역 | T | title | SMTP Authentication | SMTP 인증 | SMTP-Authentifizierung | Autenticação SMTP | Autenticación SMTP | Autenticazione SMTP | Authentification SMTP |  | 영역 타이틀 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-309 |  | 사용 | AI 번역 | T | txt | Authentication Status | 인증 상태 | Authentifizierungsstatus | Estado da Autenticação | Estado de Autenticación | Stato Autenticazione | Statut d'authentification |  | 필드 레이블 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-073 | ref | 사용 | 법인 검토 완료 | T | txt | User ID | 사용자 ID | Benutzer-ID | ID do Utilizador | ID de Usuario | ID Utente | ID utilisateur |  | 필드 레이블 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-LOG-005 | ref | 사용 | 법인 검토 완료 | T | txt | Password | 비밀번호 | Passwort | Senha | Contraseña | Password | Mot de passe |  | 필드 레이블 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-310 |  | 사용 | AI 번역 | T | btn | Verify | 확인 | Überprüfen | Verificar | Verificar | Verifica | Vérifier |  | 계정 검증 버튼 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-311 |  | 사용 | AI 번역 | T | txt | User ID and Password verified successfully. | 사용자 ID와 비밀번호가 정상적으로 인증되었습니다. | Benutzer-ID und Passwort wurden erfolgreich überprüft. | ID do utilizador e senha verificados com sucesso. | ID de usuario y contraseña verificados correctamente. | ID utente e password verificati correttamente. | ID utilisateur et mot de passe vérifiés avec succès. |  | 계정 검증 성공 문구 | SMTP Setting | TI-STN-06 |
| LID-STN-312 |  | 사용 | AI 번역 | T | txt | Invalid User ID or Password. Please check and try again. | 사용자 ID 또는 비밀번호가 올바르지 않습니다. 확인 후 다시 시도해 주세요. | Ungültige Benutzer-ID oder ungültiges Passwort. Bitte überprüfen Sie die Angaben und versuchen Sie es erneut. | ID do utilizador ou senha inválidos. Verifique e tente novamente. | ID de usuario o contraseña no válidos. Compruébelos e inténtelo de nuevo. | ID utente o password non validi. Controlla e riprova. | ID utilisateur ou mot de passe non valide. Vérifiez et réessayez. |  | 계정 검증 실패 문구 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-313 |  | 사용 | AI 번역 | T | title | Security Method | 보안 방식 | Sicherheitsmethode | Método de Segurança | Método de Seguridad | Metodo di Sicurezza | Méthode de sécurité |  | 영역 타이틀 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-314 |  | 사용 | AI 번역 | T | txt | Encryption | 암호화 | Verschlüsselung | Encriptação | Cifrado | Crittografia | Chiffrement |  | 필드 레이블 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-268 | ref | 사용 | AI 번역 | T | txt | None | 없음 | Keine | Nenhum | Ninguno | Nessuno | Aucun |  | 보안 방식 옵션 값 LIS Setting 새 행 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-315 |  | 사용 | AI 번역 | T | txt | STARTTLS | - | - | - | - | - | - |  | 보안 방식 옵션 값 기술 용어 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-316 |  | 사용 | AI 번역 | T | txt | SSL/TLS | - | - | - | - | - | - |  | 보안 방식 옵션 값 기술 용어 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |
| LID-STN-022 | ref | 사용 | 법인 검토 완료 | T | btn | Save | 저장 | Speichern | Guardar | Guardar | Salva | Enregistrer | LID-COM-BTN-013 | 저장 버튼 | SMTP Setting | TI-STN-06 / TI-STN-06/Case |

## 변경 이력

| 날짜 | 바뀐 것 | 근거 |
| --- | --- | --- |
| 2026-11-17 | 언어셋 v0.05 엑셀 목록 시트에서 옮겨 원본으로 만듦 | 사용자 요청 (서보경) |
| 2026-11-19 | 언어셋 v0.06 반영 (`db/history.md` 항목 이력 v0.06 줄) | 언어셋 v0.06 (하승현), 사용자 요청 (서보경) |
| 2026-11-26 | 언어셋 첨부 반영: 한국어 5칸 채움 (`db/history.md` 항목 이력 2026-11-26 줄) | 언어셋 첨부 파일 (하승현, R002), 사용자 요청 R003 (하승현) |
| 2026-12-11 | LID-STN-306 Server 삭제 → 사용 (SMTP Server 영역 안 서버 주소 칸 레이블, UI 기준) (`db/history.md` 항목 이력 2026-12-11 줄) | SMTP Setting Tobe · UI 문구 대조 확정 2번 (UI 기준), 사용자 요청 (서보경) |
