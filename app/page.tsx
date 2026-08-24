const updated = "24 de agosto de 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="brand">JM SOLUTIONS</div>
        <p className="eyebrow">ADAPTIVE GLASS ICONS</p>
        <h1>Política de Privacidade</h1>
        <p className="lead">Privacidade simples: a aplicação funciona localmente no seu dispositivo e não recolhe, armazena nem vende dados pessoais.</p>
        <p className="updated">Última atualização: {updated}</p>
      </header>

      <article>
        <Section title="1. Resumo">
          <p>A Adaptive Glass Icons é um pacote de ícones e wallpapers para Android. Não exige conta, não contém publicidade, não integra ferramentas de analytics e não comunica com servidores da JM Solutions.</p>
        </Section>
        <Section title="2. Dados no dispositivo">
          <p>Para mostrar a cobertura do pacote e ajudar a identificar ícones compatíveis, a app pode consultar localmente o nome, o ícone e o componente de arranque das aplicações instaladas. Esta informação permanece no dispositivo e não é transmitida à JM Solutions nem a terceiros.</p>
        </Section>
        <Section title="3. Pedidos de ícones">
          <p>Quando escolhe pedir ícones em falta, a app abre o cliente de email do dispositivo com uma mensagem preparada. Nada é enviado automaticamente: o utilizador pode rever, alterar ou cancelar o email antes do envio. Se o enviar, o conteúdo é tratado apenas para responder ao pedido e prestar suporte.</p>
        </Section>
        <Section title="4. Permissões e integrações">
          <p>A permissão de wallpaper é usada exclusivamente quando o utilizador decide aplicar um dos fundos incluídos. A aplicação também pode abrir launchers, definições do sistema ou o cliente de email através das funcionalidades normais do Android. Não utiliza o ID de publicidade nem SDKs de publicidade ou monitorização.</p>
        </Section>
        <Section title="5. Retenção, partilha e segurança">
          <p>Como não existe recolha automática de dados, não há uma base de dados de utilizadores nem dados pessoais para reter ou partilhar. As mensagens enviadas voluntariamente por email ficam sujeitas às práticas do fornecedor de email escolhido pelo utilizador e são conservadas apenas durante o período necessário para suporte.</p>
        </Section>
        <Section title="6. Crianças">
          <p>A aplicação não é dirigida a crianças com menos de 13 anos e não recolhe intencionalmente dados de crianças.</p>
        </Section>
        <Section title="7. Contacto">
          <p>Para questões de privacidade ou suporte, contacte-nos através de <a href="mailto:jmsolutionspt@gmail.com">jmsolutionspt@gmail.com</a>.</p>
        </Section>
        <Section title="8. Alterações">
          <p>Esta política pode ser atualizada quando as funcionalidades ou os requisitos legais mudarem. A data apresentada no topo identifica a versão mais recente.</p>
        </Section>

        <div className="divider" aria-hidden="true" />
        <section lang="en" className="english">
          <p className="eyebrow">ENGLISH SUMMARY</p>
          <h2>Privacy at a glance</h2>
          <p>Adaptive Glass Icons works locally on your Android device. It has no accounts, ads, analytics, advertising ID use, or JM Solutions servers. Installed app names, icons, and launch components may be read locally to display icon coverage and are never sent automatically. Icon requests open your email app and are sent only if you choose to send them. Wallpaper access is used only when you apply an included wallpaper. The app is not directed to children under 13.</p>
          <p>Privacy and support enquiries: <a href="mailto:jmsolutionspt@gmail.com">jmsolutionspt@gmail.com</a>.</p>
        </section>
      </article>
      <footer>© 2026 JM Solutions · Adaptive Glass Icons</footer>
    </main>
  );
}
