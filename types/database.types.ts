
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "auth": {
          Tables: {
            "audit_log_entries": {
                  Row: {
                    "created_at": string | null,"id": string,"instance_id": string | null,"ip_address": string,"payload": Json | null
                  }
                  Insert: {
                    "created_at"?: string | null,"id": string,"instance_id"?: string | null,"ip_address"?: string,"payload"?: Json | null
                  }
                  Update: {
                    "created_at"?: string | null,"id"?: string,"instance_id"?: string | null,"ip_address"?: string,"payload"?: Json | null
                  }
                  Relationships: [
                    
                  ]
                },"custom_oauth_providers": {
                  Row: {
                    "acceptable_client_ids": (string)[],"attribute_mapping": NonNullable<Json>,"authorization_params": NonNullable<Json>,"authorization_url": string | null,"cached_discovery": Json | null,"client_assertion_audience": string | null,"client_auth_method": string,"client_id": string,"client_secret": string,"created_at": string,"custom_claims_allowlist": (string)[],"discovery_cached_at": string | null,"discovery_url": string | null,"email_optional": boolean,"enabled": boolean,"id": string,"identifier": string,"issuer": string | null,"jwks_uri": string | null,"name": string,"pkce_enabled": boolean,"provider_type": string,"scopes": (string)[],"skip_nonce_check": boolean,"token_url": string | null,"updated_at": string,"userinfo_url": string | null
                  }
                  Insert: {
                    "acceptable_client_ids"?: (string)[],"attribute_mapping"?: NonNullable<Json>,"authorization_params"?: NonNullable<Json>,"authorization_url"?: string | null,"cached_discovery"?: Json | null,"client_assertion_audience"?: string | null,"client_auth_method"?: string,"client_id": string,"client_secret": string,"created_at"?: string,"custom_claims_allowlist"?: (string)[],"discovery_cached_at"?: string | null,"discovery_url"?: string | null,"email_optional"?: boolean,"enabled"?: boolean,"id"?: string,"identifier": string,"issuer"?: string | null,"jwks_uri"?: string | null,"name": string,"pkce_enabled"?: boolean,"provider_type": string,"scopes"?: (string)[],"skip_nonce_check"?: boolean,"token_url"?: string | null,"updated_at"?: string,"userinfo_url"?: string | null
                  }
                  Update: {
                    "acceptable_client_ids"?: (string)[],"attribute_mapping"?: NonNullable<Json>,"authorization_params"?: NonNullable<Json>,"authorization_url"?: string | null,"cached_discovery"?: Json | null,"client_assertion_audience"?: string | null,"client_auth_method"?: string,"client_id"?: string,"client_secret"?: string,"created_at"?: string,"custom_claims_allowlist"?: (string)[],"discovery_cached_at"?: string | null,"discovery_url"?: string | null,"email_optional"?: boolean,"enabled"?: boolean,"id"?: string,"identifier"?: string,"issuer"?: string | null,"jwks_uri"?: string | null,"name"?: string,"pkce_enabled"?: boolean,"provider_type"?: string,"scopes"?: (string)[],"skip_nonce_check"?: boolean,"token_url"?: string | null,"updated_at"?: string,"userinfo_url"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"flow_state": {
                  Row: {
                    "auth_code": string | null,"auth_code_issued_at": string | null,"authentication_method": string,"code_challenge": string | null,"code_challenge_method": Database["auth"]['Enums']["code_challenge_method"] | null,"created_at": string | null,"email_optional": boolean,"id": string,"invite_token": string | null,"linking_target_id": string | null,"oauth_client_state_id": string | null,"provider_access_token": string | null,"provider_refresh_token": string | null,"provider_type": string,"referrer": string | null,"updated_at": string | null,"user_id": string | null
                  }
                  Insert: {
                    "auth_code"?: string | null,"auth_code_issued_at"?: string | null,"authentication_method": string,"code_challenge"?: string | null,"code_challenge_method"?: Database["auth"]['Enums']["code_challenge_method"] | null,"created_at"?: string | null,"email_optional"?: boolean,"id": string,"invite_token"?: string | null,"linking_target_id"?: string | null,"oauth_client_state_id"?: string | null,"provider_access_token"?: string | null,"provider_refresh_token"?: string | null,"provider_type": string,"referrer"?: string | null,"updated_at"?: string | null,"user_id"?: string | null
                  }
                  Update: {
                    "auth_code"?: string | null,"auth_code_issued_at"?: string | null,"authentication_method"?: string,"code_challenge"?: string | null,"code_challenge_method"?: Database["auth"]['Enums']["code_challenge_method"] | null,"created_at"?: string | null,"email_optional"?: boolean,"id"?: string,"invite_token"?: string | null,"linking_target_id"?: string | null,"oauth_client_state_id"?: string | null,"provider_access_token"?: string | null,"provider_refresh_token"?: string | null,"provider_type"?: string,"referrer"?: string | null,"updated_at"?: string | null,"user_id"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"identities": {
                  Row: {
                    "created_at": string | null,"email": string | null,"id": string,"identity_data": NonNullable<Json>,"last_sign_in_at": string | null,"provider": string,"provider_id": string,"updated_at": string | null,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string | null,"email"?: never,"id"?: string,"identity_data": NonNullable<Json>,"last_sign_in_at"?: string | null,"provider": string,"provider_id": string,"updated_at"?: string | null,"user_id": string
                  }
                  Update: {
                    "created_at"?: string | null,"email"?: never,"id"?: string,"identity_data"?: NonNullable<Json>,"last_sign_in_at"?: string | null,"provider"?: string,"provider_id"?: string,"updated_at"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "identities_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"instances": {
                  Row: {
                    "created_at": string | null,"id": string,"raw_base_config": string | null,"updated_at": string | null,"uuid": string | null
                  }
                  Insert: {
                    "created_at"?: string | null,"id": string,"raw_base_config"?: string | null,"updated_at"?: string | null,"uuid"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"id"?: string,"raw_base_config"?: string | null,"updated_at"?: string | null,"uuid"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"mfa_amr_claims": {
                  Row: {
                    "authentication_method": string,"created_at": string,"id": string,"session_id": string,"updated_at": string
                  }
                  Insert: {
                    "authentication_method": string,"created_at": string,"id": string,"session_id": string,"updated_at": string
                  }
                  Update: {
                    "authentication_method"?: string,"created_at"?: string,"id"?: string,"session_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "mfa_amr_claims_session_id_fkey"
      columns: ["session_id"]
isOneToOne: false
      referencedRelation: "sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"mfa_challenges": {
                  Row: {
                    "created_at": string,"factor_id": string,"id": string,"ip_address": unknown,"otp_code": string | null,"verified_at": string | null,"web_authn_session_data": Json | null
                  }
                  Insert: {
                    "created_at": string,"factor_id": string,"id": string,"ip_address": unknown,"otp_code"?: string | null,"verified_at"?: string | null,"web_authn_session_data"?: Json | null
                  }
                  Update: {
                    "created_at"?: string,"factor_id"?: string,"id"?: string,"ip_address"?: unknown,"otp_code"?: string | null,"verified_at"?: string | null,"web_authn_session_data"?: Json | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "mfa_challenges_auth_factor_id_fkey"
      columns: ["factor_id"]
isOneToOne: false
      referencedRelation: "mfa_factors"
      referencedColumns: ["id"]
    }
                  ]
                },"mfa_factors": {
                  Row: {
                    "created_at": string,"factor_type": Database["auth"]['Enums']["factor_type"],"friendly_name": string | null,"id": string,"last_challenged_at": string | null,"last_webauthn_challenge_data": Json | null,"phone": string | null,"secret": string | null,"status": Database["auth"]['Enums']["factor_status"],"updated_at": string,"user_id": string,"web_authn_aaguid": string | null,"web_authn_credential": Json | null
                  }
                  Insert: {
                    "created_at": string,"factor_type": Database["auth"]['Enums']["factor_type"],"friendly_name"?: string | null,"id": string,"last_challenged_at"?: string | null,"last_webauthn_challenge_data"?: Json | null,"phone"?: string | null,"secret"?: string | null,"status": Database["auth"]['Enums']["factor_status"],"updated_at": string,"user_id": string,"web_authn_aaguid"?: string | null,"web_authn_credential"?: Json | null
                  }
                  Update: {
                    "created_at"?: string,"factor_type"?: Database["auth"]['Enums']["factor_type"],"friendly_name"?: string | null,"id"?: string,"last_challenged_at"?: string | null,"last_webauthn_challenge_data"?: Json | null,"phone"?: string | null,"secret"?: string | null,"status"?: Database["auth"]['Enums']["factor_status"],"updated_at"?: string,"user_id"?: string,"web_authn_aaguid"?: string | null,"web_authn_credential"?: Json | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "mfa_factors_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"mfa_recovery_code_sets": {
                  Row: {
                    "created_at": string,"failed_verification_count": number,"id": string,"mfa_factor_id": string,"updated_at": string,"user_id": string,"verification_locked_until": string | null
                  }
                  Insert: {
                    "created_at"?: string,"failed_verification_count"?: number,"id": string,"mfa_factor_id": string,"updated_at"?: string,"user_id": string,"verification_locked_until"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"failed_verification_count"?: number,"id"?: string,"mfa_factor_id"?: string,"updated_at"?: string,"user_id"?: string,"verification_locked_until"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "mfa_recovery_code_sets_mfa_factor_id_fkey"
      columns: ["mfa_factor_id"]
isOneToOne: true
      referencedRelation: "mfa_factors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "mfa_recovery_code_sets_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"mfa_recovery_codes": {
                  Row: {
                    "code_hash": string,"consumed_at": string | null,"created_at": string,"id": string,"mfa_recovery_code_set_id": string
                  }
                  Insert: {
                    "code_hash": string,"consumed_at"?: string | null,"created_at"?: string,"id": string,"mfa_recovery_code_set_id": string
                  }
                  Update: {
                    "code_hash"?: string,"consumed_at"?: string | null,"created_at"?: string,"id"?: string,"mfa_recovery_code_set_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "mfa_recovery_codes_mfa_recovery_code_set_id_fkey"
      columns: ["mfa_recovery_code_set_id"]
isOneToOne: false
      referencedRelation: "mfa_recovery_code_sets"
      referencedColumns: ["id"]
    }
                  ]
                },"oauth_authorizations": {
                  Row: {
                    "approved_at": string | null,"authorization_code": string | null,"authorization_id": string,"client_id": string,"code_challenge": string | null,"code_challenge_method": Database["auth"]['Enums']["code_challenge_method"] | null,"created_at": string,"expires_at": string,"id": string,"nonce": string | null,"redirect_uri": string,"resource": string | null,"response_type": Database["auth"]['Enums']["oauth_response_type"],"scope": string,"state": string | null,"status": Database["auth"]['Enums']["oauth_authorization_status"],"user_id": string | null
                  }
                  Insert: {
                    "approved_at"?: string | null,"authorization_code"?: string | null,"authorization_id": string,"client_id": string,"code_challenge"?: string | null,"code_challenge_method"?: Database["auth"]['Enums']["code_challenge_method"] | null,"created_at"?: string,"expires_at"?: string,"id": string,"nonce"?: string | null,"redirect_uri": string,"resource"?: string | null,"response_type"?: Database["auth"]['Enums']["oauth_response_type"],"scope": string,"state"?: string | null,"status"?: Database["auth"]['Enums']["oauth_authorization_status"],"user_id"?: string | null
                  }
                  Update: {
                    "approved_at"?: string | null,"authorization_code"?: string | null,"authorization_id"?: string,"client_id"?: string,"code_challenge"?: string | null,"code_challenge_method"?: Database["auth"]['Enums']["code_challenge_method"] | null,"created_at"?: string,"expires_at"?: string,"id"?: string,"nonce"?: string | null,"redirect_uri"?: string,"resource"?: string | null,"response_type"?: Database["auth"]['Enums']["oauth_response_type"],"scope"?: string,"state"?: string | null,"status"?: Database["auth"]['Enums']["oauth_authorization_status"],"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "oauth_authorizations_client_id_fkey"
      columns: ["client_id"]
isOneToOne: false
      referencedRelation: "oauth_clients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "oauth_authorizations_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"oauth_client_states": {
                  Row: {
                    "code_verifier": string | null,"created_at": string,"id": string,"provider_type": string
                  }
                  Insert: {
                    "code_verifier"?: string | null,"created_at": string,"id": string,"provider_type": string
                  }
                  Update: {
                    "code_verifier"?: string | null,"created_at"?: string,"id"?: string,"provider_type"?: string
                  }
                  Relationships: [
                    
                  ]
                },"oauth_clients": {
                  Row: {
                    "client_name": string | null,"client_secret_hash": string | null,"client_type": Database["auth"]['Enums']["oauth_client_type"],"client_uri": string | null,"created_at": string,"deleted_at": string | null,"grant_types": string,"id": string,"logo_uri": string | null,"redirect_uris": string,"registration_type": Database["auth"]['Enums']["oauth_registration_type"],"token_endpoint_auth_method": string,"updated_at": string
                  }
                  Insert: {
                    "client_name"?: string | null,"client_secret_hash"?: string | null,"client_type"?: Database["auth"]['Enums']["oauth_client_type"],"client_uri"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"grant_types": string,"id": string,"logo_uri"?: string | null,"redirect_uris": string,"registration_type": Database["auth"]['Enums']["oauth_registration_type"],"token_endpoint_auth_method": string,"updated_at"?: string
                  }
                  Update: {
                    "client_name"?: string | null,"client_secret_hash"?: string | null,"client_type"?: Database["auth"]['Enums']["oauth_client_type"],"client_uri"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"grant_types"?: string,"id"?: string,"logo_uri"?: string | null,"redirect_uris"?: string,"registration_type"?: Database["auth"]['Enums']["oauth_registration_type"],"token_endpoint_auth_method"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"oauth_consents": {
                  Row: {
                    "client_id": string,"granted_at": string,"id": string,"revoked_at": string | null,"scopes": string,"user_id": string
                  }
                  Insert: {
                    "client_id": string,"granted_at"?: string,"id": string,"revoked_at"?: string | null,"scopes": string,"user_id": string
                  }
                  Update: {
                    "client_id"?: string,"granted_at"?: string,"id"?: string,"revoked_at"?: string | null,"scopes"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "oauth_consents_client_id_fkey"
      columns: ["client_id"]
isOneToOne: false
      referencedRelation: "oauth_clients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "oauth_consents_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"one_time_tokens": {
                  Row: {
                    "created_at": string,"expires_at": string | null,"id": string,"link_token_hash": string | null,"relates_to": string,"token_hash": string,"token_type": Database["auth"]['Enums']["one_time_token_type"],"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string,"expires_at"?: string | null,"id": string,"link_token_hash"?: string | null,"relates_to": string,"token_hash": string,"token_type": Database["auth"]['Enums']["one_time_token_type"],"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"expires_at"?: string | null,"id"?: string,"link_token_hash"?: string | null,"relates_to"?: string,"token_hash"?: string,"token_type"?: Database["auth"]['Enums']["one_time_token_type"],"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "one_time_tokens_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"refresh_tokens": {
                  Row: {
                    "created_at": string | null,"id": number,"instance_id": string | null,"parent": string | null,"revoked": boolean | null,"session_id": string | null,"token": string | null,"updated_at": string | null,"user_id": string | null
                  }
                  Insert: {
                    "created_at"?: string | null,"id"?: number,"instance_id"?: string | null,"parent"?: string | null,"revoked"?: boolean | null,"session_id"?: string | null,"token"?: string | null,"updated_at"?: string | null,"user_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"id"?: number,"instance_id"?: string | null,"parent"?: string | null,"revoked"?: boolean | null,"session_id"?: string | null,"token"?: string | null,"updated_at"?: string | null,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "refresh_tokens_session_id_fkey"
      columns: ["session_id"]
isOneToOne: false
      referencedRelation: "sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"saml_providers": {
                  Row: {
                    "attribute_mapping": Json | null,"created_at": string | null,"dedicated_scope": boolean | null,"entity_id": string,"id": string,"metadata_url": string | null,"metadata_xml": string,"name_id_format": string | null,"sso_provider_id": string,"updated_at": string | null
                  }
                  Insert: {
                    "attribute_mapping"?: Json | null,"created_at"?: string | null,"dedicated_scope"?: boolean | null,"entity_id": string,"id": string,"metadata_url"?: string | null,"metadata_xml": string,"name_id_format"?: string | null,"sso_provider_id": string,"updated_at"?: string | null
                  }
                  Update: {
                    "attribute_mapping"?: Json | null,"created_at"?: string | null,"dedicated_scope"?: boolean | null,"entity_id"?: string,"id"?: string,"metadata_url"?: string | null,"metadata_xml"?: string,"name_id_format"?: string | null,"sso_provider_id"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "saml_providers_sso_provider_id_fkey"
      columns: ["sso_provider_id"]
isOneToOne: false
      referencedRelation: "sso_providers"
      referencedColumns: ["id"]
    }
                  ]
                },"saml_relay_states": {
                  Row: {
                    "created_at": string | null,"flow_state_id": string | null,"for_email": string | null,"id": string,"redirect_to": string | null,"request_id": string,"sso_provider_id": string,"updated_at": string | null
                  }
                  Insert: {
                    "created_at"?: string | null,"flow_state_id"?: string | null,"for_email"?: string | null,"id": string,"redirect_to"?: string | null,"request_id": string,"sso_provider_id": string,"updated_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"flow_state_id"?: string | null,"for_email"?: string | null,"id"?: string,"redirect_to"?: string | null,"request_id"?: string,"sso_provider_id"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "saml_relay_states_flow_state_id_fkey"
      columns: ["flow_state_id"]
isOneToOne: false
      referencedRelation: "flow_state"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "saml_relay_states_sso_provider_id_fkey"
      columns: ["sso_provider_id"]
isOneToOne: false
      referencedRelation: "sso_providers"
      referencedColumns: ["id"]
    }
                  ]
                },"schema_migrations": {
                  Row: {
                    "version": string
                  }
                  Insert: {
                    "version": string
                  }
                  Update: {
                    "version"?: string
                  }
                  Relationships: [
                    
                  ]
                },"scim_tokens": {
                  Row: {
                    "created_at": string,"expires_at": string | null,"id": string,"last_used_at": string | null,"prefix": string,"revoked_at": string | null,"sso_provider_id": string,"token_hash": string
                  }
                  Insert: {
                    "created_at"?: string,"expires_at"?: string | null,"id": string,"last_used_at"?: string | null,"prefix": string,"revoked_at"?: string | null,"sso_provider_id": string,"token_hash": string
                  }
                  Update: {
                    "created_at"?: string,"expires_at"?: string | null,"id"?: string,"last_used_at"?: string | null,"prefix"?: string,"revoked_at"?: string | null,"sso_provider_id"?: string,"token_hash"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "scim_tokens_sso_provider_id_fkey"
      columns: ["sso_provider_id"]
isOneToOne: false
      referencedRelation: "sso_providers"
      referencedColumns: ["id"]
    }
                  ]
                },"scim_users": {
                  Row: {
                    "active": boolean,"created_at": string,"deleted_at": string | null,"external_id": string | null,"id": string,"resource": NonNullable<Json>,"sso_provider_id": string,"updated_at": string,"user_id": string | null,"user_name": string
                  }
                  Insert: {
                    "active"?: never,"created_at"?: string,"deleted_at"?: string | null,"external_id"?: never,"id": string,"resource": NonNullable<Json>,"sso_provider_id": string,"updated_at"?: string,"user_id"?: string | null,"user_name"?: never
                  }
                  Update: {
                    "active"?: never,"created_at"?: string,"deleted_at"?: string | null,"external_id"?: never,"id"?: string,"resource"?: NonNullable<Json>,"sso_provider_id"?: string,"updated_at"?: string,"user_id"?: string | null,"user_name"?: never
                  }
                  Relationships: [
                    {
      foreignKeyName: "scim_users_sso_provider_id_fkey"
      columns: ["sso_provider_id"]
isOneToOne: false
      referencedRelation: "sso_providers"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "scim_users_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"sessions": {
                  Row: {
                    "aal": Database["auth"]['Enums']["aal_level"] | null,"created_at": string | null,"factor_id": string | null,"id": string,"ip": unknown,"not_after": string | null,"oauth_client_id": string | null,"refresh_token_counter": number | null,"refresh_token_hmac_key": string | null,"refreshed_at": string | null,"scopes": string | null,"tag": string | null,"updated_at": string | null,"user_agent": string | null,"user_id": string
                  }
                  Insert: {
                    "aal"?: Database["auth"]['Enums']["aal_level"] | null,"created_at"?: string | null,"factor_id"?: string | null,"id": string,"ip"?: unknown,"not_after"?: string | null,"oauth_client_id"?: string | null,"refresh_token_counter"?: number | null,"refresh_token_hmac_key"?: string | null,"refreshed_at"?: string | null,"scopes"?: string | null,"tag"?: string | null,"updated_at"?: string | null,"user_agent"?: string | null,"user_id": string
                  }
                  Update: {
                    "aal"?: Database["auth"]['Enums']["aal_level"] | null,"created_at"?: string | null,"factor_id"?: string | null,"id"?: string,"ip"?: unknown,"not_after"?: string | null,"oauth_client_id"?: string | null,"refresh_token_counter"?: number | null,"refresh_token_hmac_key"?: string | null,"refreshed_at"?: string | null,"scopes"?: string | null,"tag"?: string | null,"updated_at"?: string | null,"user_agent"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "sessions_oauth_client_id_fkey"
      columns: ["oauth_client_id"]
isOneToOne: false
      referencedRelation: "oauth_clients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "sessions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"sso_domains": {
                  Row: {
                    "created_at": string | null,"domain": string,"id": string,"sso_provider_id": string,"updated_at": string | null
                  }
                  Insert: {
                    "created_at"?: string | null,"domain": string,"id": string,"sso_provider_id": string,"updated_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"domain"?: string,"id"?: string,"sso_provider_id"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "sso_domains_sso_provider_id_fkey"
      columns: ["sso_provider_id"]
isOneToOne: false
      referencedRelation: "sso_providers"
      referencedColumns: ["id"]
    }
                  ]
                },"sso_providers": {
                  Row: {
                    "created_at": string | null,"disabled": boolean | null,"id": string,"resource_id": string | null,"updated_at": string | null
                  }
                  Insert: {
                    "created_at"?: string | null,"disabled"?: boolean | null,"id": string,"resource_id"?: string | null,"updated_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"disabled"?: boolean | null,"id"?: string,"resource_id"?: string | null,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"users": {
                  Row: {
                    "aud": string | null,"banned_until": string | null,"confirmation_sent_at": string | null,"confirmation_token": string | null,"confirmed_at": string | null,"created_at": string | null,"deleted_at": string | null,"email": string | null,"email_change": string | null,"email_change_confirm_status": number | null,"email_change_sent_at": string | null,"email_change_token_current": string | null,"email_change_token_new": string | null,"email_confirmed_at": string | null,"encrypted_password": string | null,"id": string,"instance_id": string | null,"invited_at": string | null,"is_anonymous": boolean,"is_sso_user": boolean,"is_super_admin": boolean | null,"last_sign_in_at": string | null,"phone": string | null,"phone_change": string | null,"phone_change_sent_at": string | null,"phone_change_token": string | null,"phone_confirmed_at": string | null,"raw_app_meta_data": Json | null,"raw_user_meta_data": Json | null,"reauthentication_sent_at": string | null,"reauthentication_token": string | null,"recovery_sent_at": string | null,"recovery_token": string | null,"role": string | null,"updated_at": string | null
                  }
                  Insert: {
                    "aud"?: string | null,"banned_until"?: string | null,"confirmation_sent_at"?: string | null,"confirmation_token"?: string | null,"confirmed_at"?: never,"created_at"?: string | null,"deleted_at"?: string | null,"email"?: string | null,"email_change"?: string | null,"email_change_confirm_status"?: number | null,"email_change_sent_at"?: string | null,"email_change_token_current"?: string | null,"email_change_token_new"?: string | null,"email_confirmed_at"?: string | null,"encrypted_password"?: string | null,"id": string,"instance_id"?: string | null,"invited_at"?: string | null,"is_anonymous"?: boolean,"is_sso_user"?: boolean,"is_super_admin"?: boolean | null,"last_sign_in_at"?: string | null,"phone"?: string | null,"phone_change"?: string | null,"phone_change_sent_at"?: string | null,"phone_change_token"?: string | null,"phone_confirmed_at"?: string | null,"raw_app_meta_data"?: Json | null,"raw_user_meta_data"?: Json | null,"reauthentication_sent_at"?: string | null,"reauthentication_token"?: string | null,"recovery_sent_at"?: string | null,"recovery_token"?: string | null,"role"?: string | null,"updated_at"?: string | null
                  }
                  Update: {
                    "aud"?: string | null,"banned_until"?: string | null,"confirmation_sent_at"?: string | null,"confirmation_token"?: string | null,"confirmed_at"?: never,"created_at"?: string | null,"deleted_at"?: string | null,"email"?: string | null,"email_change"?: string | null,"email_change_confirm_status"?: number | null,"email_change_sent_at"?: string | null,"email_change_token_current"?: string | null,"email_change_token_new"?: string | null,"email_confirmed_at"?: string | null,"encrypted_password"?: string | null,"id"?: string,"instance_id"?: string | null,"invited_at"?: string | null,"is_anonymous"?: boolean,"is_sso_user"?: boolean,"is_super_admin"?: boolean | null,"last_sign_in_at"?: string | null,"phone"?: string | null,"phone_change"?: string | null,"phone_change_sent_at"?: string | null,"phone_change_token"?: string | null,"phone_confirmed_at"?: string | null,"raw_app_meta_data"?: Json | null,"raw_user_meta_data"?: Json | null,"reauthentication_sent_at"?: string | null,"reauthentication_token"?: string | null,"recovery_sent_at"?: string | null,"recovery_token"?: string | null,"role"?: string | null,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"webauthn_challenges": {
                  Row: {
                    "challenge_type": string,"created_at": string,"expires_at": string,"id": string,"session_data": NonNullable<Json>,"user_id": string | null
                  }
                  Insert: {
                    "challenge_type": string,"created_at"?: string,"expires_at": string,"id"?: string,"session_data": NonNullable<Json>,"user_id"?: string | null
                  }
                  Update: {
                    "challenge_type"?: string,"created_at"?: string,"expires_at"?: string,"id"?: string,"session_data"?: NonNullable<Json>,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "webauthn_challenges_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"webauthn_credentials": {
                  Row: {
                    "aaguid": string | null,"attestation_type": string,"backed_up": boolean,"backup_eligible": boolean,"created_at": string,"credential_id": string,"friendly_name": string,"id": string,"last_used_at": string | null,"public_key": string,"sign_count": number,"transports": NonNullable<Json>,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "aaguid"?: string | null,"attestation_type"?: string,"backed_up"?: boolean,"backup_eligible"?: boolean,"created_at"?: string,"credential_id": string,"friendly_name"?: string,"id"?: string,"last_used_at"?: string | null,"public_key": string,"sign_count"?: number,"transports"?: NonNullable<Json>,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "aaguid"?: string | null,"attestation_type"?: string,"backed_up"?: boolean,"backup_eligible"?: boolean,"created_at"?: string,"credential_id"?: string,"friendly_name"?: string,"id"?: string,"last_used_at"?: string | null,"public_key"?: string,"sign_count"?: number,"transports"?: NonNullable<Json>,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "webauthn_credentials_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "email":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"jwt":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"role":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"uid":
{ Args: Record<PropertyKey, never>; Returns: string
                           }
          }
          Enums: {
            "aal_level": "aal1"|"aal2"|"aal3","code_challenge_method": "s256"|"plain","factor_status": "unverified"|"verified","factor_type": "totp"|"webauthn"|"phone"|"recovery_code","oauth_authorization_status": "pending"|"approved"|"denied"|"expired","oauth_client_type": "public"|"confidential","oauth_registration_type": "dynamic"|"manual","oauth_response_type": "code","one_time_token_type": "confirmation_token"|"reauthentication_token"|"recovery_token"|"email_change_token_new"|"email_change_token_current"|"phone_change_token"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "ai_usage": {
                  Row: {
                    "actor": string,"completion_tokens": number,"created_at": string,"feature": string,"id": number,"model": string,"prompt_tokens": number,"user_id": string
                  }
                  Insert: {
                    "actor": string,"completion_tokens"?: number,"created_at"?: string,"feature": string,"id"?: never,"model": string,"prompt_tokens"?: number,"user_id": string
                  }
                  Update: {
                    "actor"?: string,"completion_tokens"?: number,"created_at"?: string,"feature"?: string,"id"?: never,"model"?: string,"prompt_tokens"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_usage_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"billing_accounts": {
                  Row: {
                    "billing_country": string | null,"card_country": string | null,"card_label": string | null,"created_at": string,"ip_country": string | null,"mandate_id": string | null,"mandate_since": string | null,"mandate_status": string,"mollie_customer_id": string | null,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "billing_country"?: string | null,"card_country"?: string | null,"card_label"?: string | null,"created_at"?: string,"ip_country"?: string | null,"mandate_id"?: string | null,"mandate_since"?: string | null,"mandate_status"?: string,"mollie_customer_id"?: string | null,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "billing_country"?: string | null,"card_country"?: string | null,"card_label"?: string | null,"created_at"?: string,"ip_country"?: string | null,"mandate_id"?: string | null,"mandate_since"?: string | null,"mandate_status"?: string,"mollie_customer_id"?: string | null,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "billing_accounts_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"billing_balance_entries": {
                  Row: {
                    "amount_eur": number,"created_at": string,"document_id": number | null,"id": number,"kind": string,"user_id": string
                  }
                  Insert: {
                    "amount_eur": number,"created_at"?: string,"document_id"?: number | null,"id"?: never,"kind": string,"user_id": string
                  }
                  Update: {
                    "amount_eur"?: number,"created_at"?: string,"document_id"?: number | null,"id"?: never,"kind"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "billing_balance_entries_document_id_fkey"
      columns: ["document_id"]
isOneToOne: false
      referencedRelation: "billing_documents"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "billing_balance_entries_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"billing_documents": {
                  Row: {
                    "carried_in_eur": number,"country": string | null,"created_at": string,"customer_email": string | null,"customer_name": string | null,"id": number,"kind": string,"mollie_payment_id": string | null,"net_eur": number,"paid_at": string | null,"period_end": string | null,"period_start": string | null,"plan": string | null,"plan_fee_eur": number,"plan_options": Json | null,"prepaid_applied_eur": number,"receipt_number": string | null,"status": string,"total_eur": number,"usage_eur": number,"user_id": string | null,"vat_eur": number,"vat_exempt": boolean,"vat_rate": number
                  }
                  Insert: {
                    "carried_in_eur"?: number,"country"?: string | null,"created_at"?: string,"customer_email"?: string | null,"customer_name"?: string | null,"id"?: never,"kind": string,"mollie_payment_id"?: string | null,"net_eur"?: number,"paid_at"?: string | null,"period_end"?: string | null,"period_start"?: string | null,"plan"?: string | null,"plan_fee_eur"?: number,"plan_options"?: Json | null,"prepaid_applied_eur"?: number,"receipt_number"?: string | null,"status"?: string,"total_eur"?: number,"usage_eur"?: number,"user_id"?: string | null,"vat_eur"?: number,"vat_exempt"?: boolean,"vat_rate"?: number
                  }
                  Update: {
                    "carried_in_eur"?: number,"country"?: string | null,"created_at"?: string,"customer_email"?: string | null,"customer_name"?: string | null,"id"?: never,"kind"?: string,"mollie_payment_id"?: string | null,"net_eur"?: number,"paid_at"?: string | null,"period_end"?: string | null,"period_start"?: string | null,"plan"?: string | null,"plan_fee_eur"?: number,"plan_options"?: Json | null,"prepaid_applied_eur"?: number,"receipt_number"?: string | null,"status"?: string,"total_eur"?: number,"usage_eur"?: number,"user_id"?: string | null,"vat_eur"?: number,"vat_exempt"?: boolean,"vat_rate"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "billing_documents_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"connection_interests": {
                  Row: {
                    "allowed_scope": string,"compatibility_summary": string | null,"created_at": string | null,"from_user_id": string,"id": string,"in_inner_circle": boolean,"requester_placement": string | null,"status": string,"to_user_id": string
                  }
                  Insert: {
                    "allowed_scope"?: string,"compatibility_summary"?: string | null,"created_at"?: string | null,"from_user_id": string,"id"?: string,"in_inner_circle"?: boolean,"requester_placement"?: string | null,"status"?: string,"to_user_id": string
                  }
                  Update: {
                    "allowed_scope"?: string,"compatibility_summary"?: string | null,"created_at"?: string | null,"from_user_id"?: string,"id"?: string,"in_inner_circle"?: boolean,"requester_placement"?: string | null,"status"?: string,"to_user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "connection_interests_from_user_id_fkey"
      columns: ["from_user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "connection_interests_to_user_id_fkey"
      columns: ["to_user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"coupon_campaigns": {
                  Row: {
                    "active": boolean,"archived_at": string | null,"audience": string,"created_at": string,"created_by": string | null,"credit_eur": number,"expires_at": string | null,"free_days": number,"id": string,"mode": string,"name": string,"notes": string | null,"organisation": string | null,"plan_options": Json | null,"seats": number,"tier": string
                  }
                  Insert: {
                    "active"?: boolean,"archived_at"?: string | null,"audience"?: string,"created_at"?: string,"created_by"?: string | null,"credit_eur"?: number,"expires_at"?: string | null,"free_days": number,"id"?: string,"mode": string,"name": string,"notes"?: string | null,"organisation"?: string | null,"plan_options"?: Json | null,"seats": number,"tier": string
                  }
                  Update: {
                    "active"?: boolean,"archived_at"?: string | null,"audience"?: string,"created_at"?: string,"created_by"?: string | null,"credit_eur"?: number,"expires_at"?: string | null,"free_days"?: number,"id"?: string,"mode"?: string,"name"?: string,"notes"?: string | null,"organisation"?: string | null,"plan_options"?: Json | null,"seats"?: number,"tier"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "coupon_campaigns_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"coupon_codes": {
                  Row: {
                    "campaign_id": string,"code": string,"created_at": string,"id": string,"max_uses": number,"uses": number
                  }
                  Insert: {
                    "campaign_id": string,"code": string,"created_at"?: string,"id"?: string,"max_uses": number,"uses"?: number
                  }
                  Update: {
                    "campaign_id"?: string,"code"?: string,"created_at"?: string,"id"?: string,"max_uses"?: number,"uses"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "coupon_codes_campaign_id_fkey"
      columns: ["campaign_id"]
isOneToOne: false
      referencedRelation: "coupon_campaigns"
      referencedColumns: ["id"]
    }
                  ]
                },"coupon_redemptions": {
                  Row: {
                    "campaign_id": string,"code_id": string,"credit_eur": number,"credit_expired_at": string | null,"id": number,"new_account": boolean,"period_ends_at": string,"redeemed_at": string,"user_id": string
                  }
                  Insert: {
                    "campaign_id": string,"code_id": string,"credit_eur": number,"credit_expired_at"?: string | null,"id"?: never,"new_account": boolean,"period_ends_at": string,"redeemed_at"?: string,"user_id": string
                  }
                  Update: {
                    "campaign_id"?: string,"code_id"?: string,"credit_eur"?: number,"credit_expired_at"?: string | null,"id"?: never,"new_account"?: boolean,"period_ends_at"?: string,"redeemed_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "coupon_redemptions_campaign_id_fkey"
      columns: ["campaign_id"]
isOneToOne: false
      referencedRelation: "coupon_campaigns"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "coupon_redemptions_code_id_fkey"
      columns: ["code_id"]
isOneToOne: false
      referencedRelation: "coupon_codes"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "coupon_redemptions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"custom_circle_members": {
                  Row: {
                    "circle_id": string,"created_at": string,"member_id": string
                  }
                  Insert: {
                    "circle_id": string,"created_at"?: string,"member_id": string
                  }
                  Update: {
                    "circle_id"?: string,"created_at"?: string,"member_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "custom_circle_members_circle_id_fkey"
      columns: ["circle_id"]
isOneToOne: false
      referencedRelation: "custom_circles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "custom_circle_members_member_id_fkey"
      columns: ["member_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"custom_circles": {
                  Row: {
                    "created_at": string,"id": string,"in_inner": boolean,"isolated": boolean,"name": string,"owner_id": string,"parent_id": string | null
                  }
                  Insert: {
                    "created_at"?: string,"id"?: string,"in_inner"?: boolean,"isolated"?: boolean,"name": string,"owner_id": string,"parent_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"in_inner"?: boolean,"isolated"?: boolean,"name"?: string,"owner_id"?: string,"parent_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "custom_circles_owner_id_fkey"
      columns: ["owner_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "custom_circles_parent_id_fkey"
      columns: ["parent_id"]
isOneToOne: false
      referencedRelation: "custom_circles"
      referencedColumns: ["id"]
    }
                  ]
                },"notifications": {
                  Row: {
                    "created_at": string | null,"id": string,"message": string,"metadata": Json | null,"read": boolean | null,"type": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string | null,"id"?: string,"message": string,"metadata"?: Json | null,"read"?: boolean | null,"type": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string | null,"id"?: string,"message"?: string,"metadata"?: Json | null,"read"?: boolean | null,"type"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notifications_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"plan_changes": {
                  Row: {
                    "created_at": string,"effective_at": string,"from_plan": string | null,"id": number,"options": Json | null,"to_plan": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string,"effective_at"?: string,"from_plan"?: string | null,"id"?: never,"options"?: Json | null,"to_plan": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"effective_at"?: string,"from_plan"?: string | null,"id"?: never,"options"?: Json | null,"to_plan"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "plan_changes_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"search_chunks": {
                  Row: {
                    "content": string,"created_at": string,"embedding": string,"id": number,"section_hash": string,"section_id": string,"user_id": string
                  }
                  Insert: {
                    "content": string,"created_at"?: string,"embedding": string,"id"?: never,"section_hash": string,"section_id": string,"user_id": string
                  }
                  Update: {
                    "content"?: string,"created_at"?: string,"embedding"?: string,"id"?: never,"section_hash"?: string,"section_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "search_chunks_section_id_fkey"
      columns: ["section_id"]
isOneToOne: false
      referencedRelation: "vault_sections"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "search_chunks_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"similarity_group_results": {
                  Row: {
                    "created_at": string,"group_key": string,"input_hash": string,"result": NonNullable<Json>,"target_ids": (string)[],"viewer_id": string
                  }
                  Insert: {
                    "created_at"?: string,"group_key": string,"input_hash": string,"result": NonNullable<Json>,"target_ids": (string)[],"viewer_id": string
                  }
                  Update: {
                    "created_at"?: string,"group_key"?: string,"input_hash"?: string,"result"?: NonNullable<Json>,"target_ids"?: (string)[],"viewer_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "similarity_group_results_viewer_id_fkey"
      columns: ["viewer_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"similarity_results": {
                  Row: {
                    "created_at": string,"input_hash": string,"result": NonNullable<Json>,"target_id": string,"viewer_id": string
                  }
                  Insert: {
                    "created_at"?: string,"input_hash": string,"result": NonNullable<Json>,"target_id": string,"viewer_id": string
                  }
                  Update: {
                    "created_at"?: string,"input_hash"?: string,"result"?: NonNullable<Json>,"target_id"?: string,"viewer_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "similarity_results_target_id_fkey"
      columns: ["target_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "similarity_results_viewer_id_fkey"
      columns: ["viewer_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"uploaded_files": {
                  Row: {
                    "created_at": string | null,"extracted_text": string | null,"extraction_confirmed": boolean | null,"file_name": string,"file_url": string,"id": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string | null,"extracted_text"?: string | null,"extraction_confirmed"?: boolean | null,"file_name": string,"file_url": string,"id"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string | null,"extracted_text"?: string | null,"extraction_confirmed"?: boolean | null,"file_name"?: string,"file_url"?: string,"id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "uploaded_files_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"users": {
                  Row: {
                    "avatar_url": string | null,"billing_exempt": boolean,"contact_links": Json | null,"created_at": string | null,"discover_mode": string | null,"display_currency": string,"display_name": string,"id": string,"is_admin": boolean,"is_discoverable": boolean | null,"monthly_spend_limit_cents": number,"pending_plan": string | null,"plan": string,"plan_options": Json | null,"public_scope": string,"report_emails": boolean,"report_emails_monthly": boolean,"report_emails_weekly": boolean,"short_bio": string | null,"sponsored_until": string | null,"trial_ends_at": string,"use_own_vault_in_chats": boolean,"username": string
                  }
                  Insert: {
                    "avatar_url"?: string | null,"billing_exempt"?: boolean,"contact_links"?: Json | null,"created_at"?: string | null,"discover_mode"?: string | null,"display_currency"?: string,"display_name": string,"id": string,"is_admin"?: boolean,"is_discoverable"?: boolean | null,"monthly_spend_limit_cents"?: number,"pending_plan"?: string | null,"plan"?: string,"plan_options"?: Json | null,"public_scope"?: string,"report_emails"?: boolean,"report_emails_monthly"?: boolean,"report_emails_weekly"?: boolean,"short_bio"?: string | null,"sponsored_until"?: string | null,"trial_ends_at"?: string,"use_own_vault_in_chats"?: boolean,"username": string
                  }
                  Update: {
                    "avatar_url"?: string | null,"billing_exempt"?: boolean,"contact_links"?: Json | null,"created_at"?: string | null,"discover_mode"?: string | null,"display_currency"?: string,"display_name"?: string,"id"?: string,"is_admin"?: boolean,"is_discoverable"?: boolean | null,"monthly_spend_limit_cents"?: number,"pending_plan"?: string | null,"plan"?: string,"plan_options"?: Json | null,"public_scope"?: string,"report_emails"?: boolean,"report_emails_monthly"?: boolean,"report_emails_weekly"?: boolean,"short_bio"?: string | null,"sponsored_until"?: string | null,"trial_ends_at"?: string,"use_own_vault_in_chats"?: boolean,"username"?: string
                  }
                  Relationships: [
                    
                  ]
                },"vault_folders": {
                  Row: {
                    "color": string,"created_at": string | null,"id": string,"name": string,"user_id": string
                  }
                  Insert: {
                    "color"?: string,"created_at"?: string | null,"id"?: string,"name": string,"user_id": string
                  }
                  Update: {
                    "color"?: string,"created_at"?: string | null,"id"?: string,"name"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "vault_folders_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"vault_sections": {
                  Row: {
                    "circle": string,"content": string | null,"custom_circle_id": string | null,"domain": string,"folder_id": string | null,"id": string,"is_personal": boolean,"is_professional": boolean,"label": string,"last_confirmed_at": string | null,"section_type": string,"source": string | null,"updated_at": string | null,"user_id": string
                  }
                  Insert: {
                    "circle"?: string,"content"?: string | null,"custom_circle_id"?: string | null,"domain": string,"folder_id"?: string | null,"id"?: string,"is_personal"?: boolean,"is_professional"?: boolean,"label": string,"last_confirmed_at"?: string | null,"section_type": string,"source"?: string | null,"updated_at"?: string | null,"user_id": string
                  }
                  Update: {
                    "circle"?: string,"content"?: string | null,"custom_circle_id"?: string | null,"domain"?: string,"folder_id"?: string | null,"id"?: string,"is_personal"?: boolean,"is_professional"?: boolean,"label"?: string,"last_confirmed_at"?: string | null,"section_type"?: string,"source"?: string | null,"updated_at"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "vault_sections_custom_circle_id_fkey"
      columns: ["custom_circle_id"]
isOneToOne: false
      referencedRelation: "custom_circles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "vault_sections_folder_id_fkey"
      columns: ["folder_id"]
isOneToOne: false
      referencedRelation: "vault_folders"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "vault_sections_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"visitor_insights": {
                  Row: {
                    "category": string,"created_at": string,"id": string,"profile_user_id": string,"statement": string
                  }
                  Insert: {
                    "category": string,"created_at"?: string,"id"?: string,"profile_user_id": string,"statement": string
                  }
                  Update: {
                    "category"?: string,"created_at"?: string,"id"?: string,"profile_user_id"?: string,"statement"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "visitor_insights_profile_user_id_fkey"
      columns: ["profile_user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"visitor_query_log": {
                  Row: {
                    "count": number | null,"created_at": string | null,"id": string,"profile_user_id": string,"surfaced_to_owner": boolean | null,"topic_cluster": string
                  }
                  Insert: {
                    "count"?: number | null,"created_at"?: string | null,"id"?: string,"profile_user_id": string,"surfaced_to_owner"?: boolean | null,"topic_cluster": string
                  }
                  Update: {
                    "count"?: number | null,"created_at"?: string | null,"id"?: string,"profile_user_id"?: string,"surfaced_to_owner"?: boolean | null,"topic_cluster"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "visitor_query_log_profile_user_id_fkey"
      columns: ["profile_user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                },"visitor_reports": {
                  Row: {
                    "created_at": string,"emailed_at": string | null,"id": string,"period_end": string,"period_start": string,"period_type": string,"profile_user_id": string,"report": NonNullable<Json>,"total": number
                  }
                  Insert: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"period_end": string,"period_start": string,"period_type": string,"profile_user_id": string,"report"?: NonNullable<Json>,"total"?: number
                  }
                  Update: {
                    "created_at"?: string,"emailed_at"?: string | null,"id"?: string,"period_end"?: string,"period_start"?: string,"period_type"?: string,"profile_user_id"?: string,"report"?: NonNullable<Json>,"total"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "visitor_reports_profile_user_id_fkey"
      columns: ["profile_user_id"]
isOneToOne: false
      referencedRelation: "users"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "admin_balance_summary":
{ Args: { "p_since": string }; Returns: {
              "amount_eur": number,"entries": number,"kind": string,"month": string
            }[]
                           },
"admin_billing_summary":
{ Args: { "p_since": string }; Returns: {
              "documents": number,"kind": string,"month": string,"plan_fee_eur": number,"prepaid_applied_eur": number,"status": string,"total_eur": number,"usage_eur": number
            }[]
                           },
"admin_usage_by_user":
{ Args: { "p_since": string }; Returns: {
              "calls": number,"completion_tokens": number,"feature": string,"model": string,"prompt_tokens": number,"user_id": string
            }[]
                           },
"admin_usage_summary":
{ Args: { "p_campaign"?: string,"p_since": string,"p_until": string }; Returns: {
              "calls": number,"completion_tokens": number,"feature": string,"model": string,"month": string,"prompt_tokens": number,"users": number
            }[]
                           },
"ai_usage_since":
{ Args: { "p_since": string,"p_user_id": string }; Returns: {
              "calls": number,"completion_tokens": number,"feature": string,"model": string,"prompt_tokens": number
            }[]
                           },
"next_receipt_number":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"normalize_plan_options":
{ Args: { "opts": Json }; Returns: Json
                           },
"plan_vault_limit":
{ Args: { "opts": Json,"p": string }; Returns: number
                           },
"redeem_coupon":
{ Args: { "p_code": string,"p_new_account": boolean,"p_user_id": string }; Returns: {
              "campaign_id": string,"campaign_name": string,"credit_eur": number,"free_days": number,"period_ends_at": string,"plan_options": Json,"tier": string
            }[]
                           },
"release_coupon_seats":
{ Args: { "p_user_id": string }; Returns: number
                           },
"search_match_chunks":
{ Args: { "exclude_user": string,"keywords": (string)[],"match_count": number,"query_embedding": string }; Returns: {
              "content": string,"distance": number,"section_id": string,"user_id": string
            }[]
                           },
"search_stale_users":
{ Args: { "max_users": number }; Returns: {
              "user_id": string
            }[]
                           },
"vault_char_limit":
{ Args: { "uid": string }; Returns: number
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"storage": {
          Tables: {
            "bucket_lifecycle_states": {
                  Row: {
                    "bucket_id": string,"claim_id": string | null,"claim_until": string | null,"continuation": Json | null,"failure_count": number,"generation": string | null,"last_completed_at": string | null,"last_error": Json | null,"last_result": Json | null,"last_started_at": string | null,"last_success_at": string | null,"next_run_at": string | null,"updated_at": string
                  }
                  Insert: {
                    "bucket_id": string,"claim_id"?: string | null,"claim_until"?: string | null,"continuation"?: Json | null,"failure_count"?: number,"generation"?: string | null,"last_completed_at"?: string | null,"last_error"?: Json | null,"last_result"?: Json | null,"last_started_at"?: string | null,"last_success_at"?: string | null,"next_run_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "bucket_id"?: string,"claim_id"?: string | null,"claim_until"?: string | null,"continuation"?: Json | null,"failure_count"?: number,"generation"?: string | null,"last_completed_at"?: string | null,"last_error"?: Json | null,"last_result"?: Json | null,"last_started_at"?: string | null,"last_success_at"?: string | null,"next_run_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "bucket_lifecycle_states_bucket_id_fkey"
      columns: ["bucket_id"]
isOneToOne: true
      referencedRelation: "buckets"
      referencedColumns: ["id"]
    }
                  ]
                },"buckets": {
                  Row: {
                    "allowed_mime_types": (string)[] | null,"avif_autodetection": boolean | null,"created_at": string | null,"file_size_limit": number | null,"id": string,"lifecycle_configuration": Json | null,"lifecycle_configuration_generation": string | null,"name": string,"owner": string | null,"owner_id": string | null,"public": boolean | null,"type": Database["storage"]['Enums']["buckettype"],"updated_at": string | null,"versioning_status": string
                  }
                  Insert: {
                    "allowed_mime_types"?: (string)[] | null,"avif_autodetection"?: boolean | null,"created_at"?: string | null,"file_size_limit"?: number | null,"id": string,"lifecycle_configuration"?: Json | null,"lifecycle_configuration_generation"?: string | null,"name": string,"owner"?: string | null,"owner_id"?: string | null,"public"?: boolean | null,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string | null,"versioning_status"?: string
                  }
                  Update: {
                    "allowed_mime_types"?: (string)[] | null,"avif_autodetection"?: boolean | null,"created_at"?: string | null,"file_size_limit"?: number | null,"id"?: string,"lifecycle_configuration"?: Json | null,"lifecycle_configuration_generation"?: string | null,"name"?: string,"owner"?: string | null,"owner_id"?: string | null,"public"?: boolean | null,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string | null,"versioning_status"?: string
                  }
                  Relationships: [
                    
                  ]
                },"buckets_analytics": {
                  Row: {
                    "created_at": string,"deleted_at": string | null,"format": string,"id": string,"name": string,"type": Database["storage"]['Enums']["buckettype"],"updated_at": string
                  }
                  Insert: {
                    "created_at"?: string,"deleted_at"?: string | null,"format"?: string,"id"?: string,"name": string,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"deleted_at"?: string | null,"format"?: string,"id"?: string,"name"?: string,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"buckets_vectors": {
                  Row: {
                    "created_at": string,"id": string,"type": Database["storage"]['Enums']["buckettype"],"updated_at": string
                  }
                  Insert: {
                    "created_at"?: string,"id": string,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"type"?: Database["storage"]['Enums']["buckettype"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"lifecycle_abandoned_artifacts": {
                  Row: {
                    "attempted_at": string,"bucket_id": string,"key": string,"name": string,"version": string | null
                  }
                  Insert: {
                    "attempted_at"?: string,"bucket_id": string,"key": string,"name": string,"version"?: string | null
                  }
                  Update: {
                    "attempted_at"?: string,"bucket_id"?: string,"key"?: string,"name"?: string,"version"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"migrations": {
                  Row: {
                    "executed_at": string | null,"hash": string,"id": number,"name": string
                  }
                  Insert: {
                    "executed_at"?: string | null,"hash": string,"id": number,"name": string
                  }
                  Update: {
                    "executed_at"?: string | null,"hash"?: string,"id"?: number,"name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"objects": {
                  Row: {
                    "archived_at": string | null,"bucket_id": string | null,"created_at": string | null,"id": string,"is_delete_marker": boolean,"is_versioned": boolean,"last_accessed_at": string | null,"metadata": Json | null,"name": string | null,"owner": string | null,"owner_id": string | null,"path_tokens": (string)[] | null,"updated_at": string | null,"user_metadata": Json | null,"version": string | null
                  }
                  Insert: {
                    "archived_at"?: string | null,"bucket_id"?: string | null,"created_at"?: string | null,"id"?: string,"is_delete_marker"?: boolean,"is_versioned"?: boolean,"last_accessed_at"?: string | null,"metadata"?: Json | null,"name"?: string | null,"owner"?: string | null,"owner_id"?: string | null,"path_tokens"?: never,"updated_at"?: string | null,"user_metadata"?: Json | null,"version"?: string | null
                  }
                  Update: {
                    "archived_at"?: string | null,"bucket_id"?: string | null,"created_at"?: string | null,"id"?: string,"is_delete_marker"?: boolean,"is_versioned"?: boolean,"last_accessed_at"?: string | null,"metadata"?: Json | null,"name"?: string | null,"owner"?: string | null,"owner_id"?: string | null,"path_tokens"?: never,"updated_at"?: string | null,"user_metadata"?: Json | null,"version"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "objects_bucketId_fkey"
      columns: ["bucket_id"]
isOneToOne: false
      referencedRelation: "buckets"
      referencedColumns: ["id"]
    }
                  ]
                },"s3_multipart_uploads": {
                  Row: {
                    "bucket_id": string,"created_at": string,"id": string,"in_progress_size": number,"key": string,"metadata": Json | null,"owner_id": string | null,"upload_signature": string,"user_metadata": Json | null,"version": string
                  }
                  Insert: {
                    "bucket_id": string,"created_at"?: string,"id": string,"in_progress_size"?: number,"key": string,"metadata"?: Json | null,"owner_id"?: string | null,"upload_signature": string,"user_metadata"?: Json | null,"version": string
                  }
                  Update: {
                    "bucket_id"?: string,"created_at"?: string,"id"?: string,"in_progress_size"?: number,"key"?: string,"metadata"?: Json | null,"owner_id"?: string | null,"upload_signature"?: string,"user_metadata"?: Json | null,"version"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "s3_multipart_uploads_bucket_id_fkey"
      columns: ["bucket_id"]
isOneToOne: false
      referencedRelation: "buckets"
      referencedColumns: ["id"]
    }
                  ]
                },"s3_multipart_uploads_parts": {
                  Row: {
                    "bucket_id": string,"created_at": string,"etag": string,"id": string,"key": string,"owner_id": string | null,"part_number": number,"size": number,"upload_id": string,"version": string
                  }
                  Insert: {
                    "bucket_id": string,"created_at"?: string,"etag": string,"id"?: string,"key": string,"owner_id"?: string | null,"part_number": number,"size"?: number,"upload_id": string,"version": string
                  }
                  Update: {
                    "bucket_id"?: string,"created_at"?: string,"etag"?: string,"id"?: string,"key"?: string,"owner_id"?: string | null,"part_number"?: number,"size"?: number,"upload_id"?: string,"version"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "s3_multipart_uploads_parts_bucket_id_fkey"
      columns: ["bucket_id"]
isOneToOne: false
      referencedRelation: "buckets"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "s3_multipart_uploads_parts_upload_id_fkey"
      columns: ["upload_id"]
isOneToOne: false
      referencedRelation: "s3_multipart_uploads"
      referencedColumns: ["id"]
    }
                  ]
                },"vector_indexes": {
                  Row: {
                    "bucket_id": string,"created_at": string,"data_type": string,"dimension": number,"distance_metric": string,"id": string,"metadata_configuration": Json | null,"name": string,"updated_at": string
                  }
                  Insert: {
                    "bucket_id": string,"created_at"?: string,"data_type": string,"dimension": number,"distance_metric": string,"id"?: string,"metadata_configuration"?: Json | null,"name": string,"updated_at"?: string
                  }
                  Update: {
                    "bucket_id"?: string,"created_at"?: string,"data_type"?: string,"dimension"?: number,"distance_metric"?: string,"id"?: string,"metadata_configuration"?: Json | null,"name"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "vector_indexes_bucket_id_fkey"
      columns: ["bucket_id"]
isOneToOne: false
      referencedRelation: "buckets_vectors"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "allow_any_operation":
{ Args: { "expected_operations": (string)[] }; Returns: boolean
                           },
"allow_only_operation":
{ Args: { "expected_operation": string }; Returns: boolean
                           },
"can_insert_object":
{ Args: { "bucketid": string,"metadata": Json,"name": string,"owner": string }; Returns: undefined
                           },
"delete_lifecycle_objects":
{ Args: { "object_ids": (string)[] }; Returns: {
              "id": string,"is_delete_marker": boolean,"metadata": Json
            }[]
                           },
"extension":
{ Args: { "name": string }; Returns: string
                           },
"filename":
{ Args: { "name": string }; Returns: string
                           },
"foldername":
{ Args: { "name": string }; Returns: (string)[]
                           },
"get_common_prefix":
{ Args: { "p_delimiter": string,"p_key": string,"p_prefix": string }; Returns: string
                           },
"get_size_by_bucket":
{ Args: { "delete_markers"?: string,"noncurrent_versions"?: string }; Returns: {
              "bucket_id": string,"size": number
            }[]
                           },
"list_multipart_uploads_with_delimiter":
{ Args: { "bucket_id": string,"delimiter_param": string,"max_keys"?: number,"next_key_token"?: string,"next_upload_token"?: string,"prefix_param": string,"raw_prefix_param"?: string }; Returns: {
              "created_at": string,"id": string,"key": string
            }[]
                           },
"list_objects_with_delimiter":
{ Args: { "_bucket_id": string,"delete_markers"?: string,"delimiter_param": string,"max_keys"?: number,"next_token"?: string,"next_token_archived_at"?: string,"next_token_version"?: string,"noncurrent_versions"?: string,"prefix_param": string,"sort_order"?: string,"start_after"?: string }; Returns: {
              "archived_at": string,"created_at": string,"id": string,"is_delete_marker": boolean,"is_versioned": boolean,"last_accessed_at": string,"metadata": Json,"name": string,"updated_at": string,"version": string
            }[]
                           },
"operation":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"reconcile_lifecycle_state":
{ Args: { "policy_changed": boolean,"target_bucket_id": string }; Returns: undefined
                           },
"search":
{ Args: { "bucketname": string,"delete_markers"?: string,"levels"?: number,"limits"?: number,"noncurrent_versions"?: string,"offsets"?: number,"prefix": string,"search"?: string,"sortcolumn"?: string,"sortorder"?: string }; Returns: {
              "archived_at": string,"created_at": string,"id": string,"is_delete_marker": boolean,"is_versioned": boolean,"last_accessed_at": string,"metadata": Json,"name": string,"updated_at": string,"version": string
            }[]
                           },
"search_by_timestamp":
{ Args: { "delete_markers"?: string,"noncurrent_versions"?: string,"p_bucket_id": string,"p_level": number,"p_limit": number,"p_prefix": string,"p_sort_column": string,"p_sort_column_after": string,"p_sort_order": string,"p_start_after": string,"p_start_after_version"?: string }; Returns: {
              "archived_at": string,"created_at": string,"id": string,"is_delete_marker": boolean,"is_versioned": boolean,"key": string,"last_accessed_at": string,"metadata": Json,"name": string,"updated_at": string,"version": string
            }[]
                           },
"search_v2":
{ Args: { "bucket_name": string,"delete_markers"?: string,"levels"?: number,"limits"?: number,"noncurrent_versions"?: string,"prefix": string,"sort_column"?: string,"sort_column_after"?: string,"sort_order"?: string,"start_after"?: string,"start_after_archived_at"?: string,"start_after_is_continuation"?: boolean,"start_after_version"?: string }; Returns: {
              "archived_at": string,"created_at": string,"id": string,"is_delete_marker": boolean,"is_versioned": boolean,"key": string,"last_accessed_at": string,"metadata": Json,"name": string,"updated_at": string,"version": string
            }[]
                           }
          }
          Enums: {
            "buckettype": "STANDARD"|"ANALYTICS"|"VECTOR"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "auth": {
          Enums: {
            "aal_level": ["aal1", "aal2", "aal3"],"code_challenge_method": ["s256", "plain"],"factor_status": ["unverified", "verified"],"factor_type": ["totp", "webauthn", "phone", "recovery_code"],"oauth_authorization_status": ["pending", "approved", "denied", "expired"],"oauth_client_type": ["public", "confidential"],"oauth_registration_type": ["dynamic", "manual"],"oauth_response_type": ["code"],"one_time_token_type": ["confirmation_token", "reauthentication_token", "recovery_token", "email_change_token_new", "email_change_token_current", "phone_change_token"]
          }
        },"public": {
          Enums: {
            
          }
        },"storage": {
          Enums: {
            "buckettype": ["STANDARD", "ANALYTICS", "VECTOR"]
          }
        }
} as const

