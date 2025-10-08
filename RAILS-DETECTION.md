# 🔍 Detecção Persistente do App Capacitor no Rails

## 📱 Estratégias de Identificação Mobile

### Estratégia 1: Subdomínio Mobile (Mais Elegante) ⭐

**Recomendação**: Use o subdomínio `mobile.braduca.com.br` para toda navegação PWA.

**Vantagens:**

- ✅ Identificação automática via domínio
- ✅ Permite configurações específicas para mobile
- ✅ SEO e analytics separados
- ✅ Mais semântico e profissional
- ✅ Não depende de cookies ou parâmetros

**Implementação no App:**

```typescript
// useMobileNavigation.ts já configurado
const mobileUrl = getMobileUrl("/login"); // http://mobile.braduca.com.br/login
```

**Detecção no Rails:**

```ruby
# No ApplicationController
def from_mobile_app?
  request.host.start_with?('mobile.')
end

# Uso nos controllers
def index
  if from_mobile_app?
    render :mobile_version
  else
    render :desktop_version
  end
end
```

### Estratégia 2: Cookie Persistente (Alternativa)

O app define um cookie que persiste durante toda a navegação:

```ruby
# No ApplicationController
before_action :set_capacitor_cookie, if: :capacitor_app_request?
before_action :check_capacitor_user

private

def capacitor_app_request?
  params[:set_capacitor_cookie].present? || params[:app_source] == 'capacitor'
end

def set_capacitor_cookie
  if params[:set_capacitor_cookie]
    begin
      # Decodifica dados enviados pelo app
      cookie_data = JSON.parse(Base64.decode64(params[:set_capacitor_cookie]))

      # Define cookie persistente
      cookies.permanent[:capacitor_app] = {
        value: {
          app: cookie_data['app'],
          version: cookie_data['version'],
          timestamp: cookie_data['timestamp']
        }.to_json,
        httponly: true,
        secure: Rails.env.production?,
        same_site: :lax
      }

      Rails.logger.info "Cookie Capacitor definido: #{cookie_data}"
    rescue JSON::ParserError, ArgumentError => e
      Rails.logger.error "Erro ao processar cookie Capacitor: #{e.message}"
    end
  end
end

def check_capacitor_user
  @is_capacitor_app = capacitor_user?
end

def capacitor_user?
  return true if cookies[:capacitor_app].present?
  return true if params[:app_source] == 'capacitor'
  return true if request.user_agent&.include?('CapacitorBraduca')
  false
end
```

### Middleware Alternativo (app/middleware/capacitor_detector.rb)

```ruby
class CapacitorDetector
  def initialize(app)
    @app = app
  end

  def call(env)
    request = Rack::Request.new(env)

    # Se recebeu parâmetro do Capacitor, define cookie
    if request.params['set_capacitor_cookie']
      begin
        cookie_data = JSON.parse(Base64.decode64(request.params['set_capacitor_cookie']))

        # Define cookie na resposta
        status, headers, body = @app.call(env)
        response = Rack::Response.new(body, status, headers)

        response.set_cookie('capacitor_app', {
          value: cookie_data.to_json,
          max_age: 1.year,
          httponly: true,
          secure: request.ssl?,
          same_site: :lax
        })

        response.finish
      rescue => e
        Rails.logger.error "Erro no middleware Capacitor: #{e.message}"
        @app.call(env)
      end
    else
      @app.call(env)
    end
  end
end

# config/application.rb
config.middleware.use CapacitorDetector
```

### Método 2: Uso nos Controllers

```ruby
class SessionsController < ApplicationController
  def new
    if capacitor_user?
      # Versão mobile do login
      render 'mobile_login', layout: 'mobile'
    else
      # Versão web normal
      render 'new'
    end
  end

  def create
    # ... lógica de login ...

    if capacitor_user?
      # Redireciona para página que fecha o In-App Browser
      redirect_to capacitor_success_path
    else
      redirect_to dashboard_path
    end
  end
end
```

### Método 2: User Agent (Backup)

```ruby
def capacitor_user_agent?
  request.user_agent&.include?('CapacitorBraduca')
end
```

### Método 3: Combinado (Recomendado)

```ruby
def mobile_app_user?
  from_capacitor_app? ||
  capacitor_user_agent? ||
  params[:app_version].present?
end
```

## 🔄 Redirecionamento após Login

### Para voltar ao app após login:

```ruby
# Após login bem-sucedido
if mobile_app_user?
  # Redireciona para uma página que fecha o In-App Browser
  redirect_to mobile_login_success_path
else
  redirect_to dashboard_path
end
```

### Página de sucesso mobile:

```erb
<!-- mobile_login_success.html.erb -->
<script>
  // Fecha o In-App Browser e volta para o app
  if (window.CapacitorWebView) {
    window.CapacitorWebView.close();
  } else {
    // Fallback: mensagem de sucesso
    alert('Login realizado com sucesso! Você pode fechar esta janela.');
  }
</script>
```

## 🧪 URLs de Exemplo

### URL do Login (gerada automaticamente):

```
http://172.31.165.94:3100/users/sign_in?app_source=capacitor&app_name=braduca&app_version=1.0.0
```

### Detecção no Rails:

```ruby
# params[:app_source] => "capacitor"
# params[:app_name] => "braduca"
# params[:app_version] => "1.0.0"
```
